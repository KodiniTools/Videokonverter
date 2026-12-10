import { spawn } from 'child_process';
import fs from 'fs/promises';
import {
  QUALITY_PRESETS,
  type ConversionOptions,
  type VideoFormat,
  type VideoQuality,
} from '../types/conversion.js';
import { broadcastProgress } from '../websocket.js';
import { ProcessManagerService } from './process-manager.service.js';
import {
  computeProgress,
  parseDurationFromStderr,
  parseProcessedTimeFromStderr,
  probeDuration,
} from './media-probe.service.js';

export class FFmpegService {
  private processManager = new ProcessManagerService();

  /**
   * Gibt Zugriff auf den Process Manager (für Graceful Shutdown)
   */
  getProcessManager(): ProcessManagerService {
    return this.processManager;
  }
  /**
   * Main conversion method - CPU only (GPU disabled due to server limitations)
   */
  async convert(options: ConversionOptions): Promise<void> {
    const { jobId, inputPath, outputPath, targetFormat, quality } = options;
    const settings = QUALITY_PRESETS[quality];

    console.log(`[FFmpeg] 💻 CPU encoding (quality: ${quality})`);

    // CPU conversion with optimizations
    await this.convertWithCPU(options, settings);
  }

  /**
   * CPU encoding with format-specific parameters (see buildFfmpegArgs).
   */
  private async convertWithCPU(
    options: ConversionOptions,
    _settings: { bitrate: string; preset: string }
  ): Promise<void> {
    const { jobId, inputPath, outputPath, quality } = options;
    const args = buildFfmpegArgs(options);

    console.log(`[FFmpeg] 💻 CPU: ${getCodec(options.targetFormat)} (quality: ${quality})`);
    console.log(`[FFmpeg] Command: ffmpeg ${args.join(' ')}`);

    return this.runFFmpeg(jobId, args, inputPath, outputPath);
  }

  /**
   * Execute FFmpeg with progress tracking
   */
  private async runFFmpeg(
    jobId: string,
    args: string[],
    inputPath: string,
    outputPath?: string
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const ffmpegProcess = spawn('ffmpeg', args);

      // Finde outputPath aus args (letztes Argument)
      const finalOutputPath = outputPath || args[args.length - 1];

      // Prozess im Process Manager registrieren
      this.processManager.register(jobId, ffmpegProcess, inputPath, finalOutputPath);

      // FIX Problem 3: Ring-Buffer statt unbegrenztem String
      // Nur letzte 100 Zeilen behalten statt gesamten stderr (spart 50+ MB pro Konvertierung)
      const stderrLines: string[] = [];
      const MAX_STDERR_LINES = 100;
      let duration = 0;
      let lastProgress = 0;
      let lastProcessed = 0;
      let lastIndeterminateBroadcast = 0;
      let finished = false;

      broadcastProgress({
        jobId,
        progress: 0,
        status: 'processing',
      });

      const emitProgress = () => {
        if (finished) return;
        if (duration > 0) {
          const progress = computeProgress(lastProcessed, duration);
          if (progress > lastProgress) {
            lastProgress = progress;
            broadcastProgress({
              jobId,
              progress,
              status: 'processing',
            });
          }
          return;
        }
        // Duration unknown (yet): tell the client that work is happening so it
        // can show an indeterminate bar instead of a stuck 0 %. Throttled.
        const now = Date.now();
        if (now - lastIndeterminateBroadcast >= 1000) {
          lastIndeterminateBroadcast = now;
          broadcastProgress({
            jobId,
            progress: 0,
            status: 'processing',
            indeterminate: true,
            processedSeconds: Math.floor(lastProcessed),
          });
        }
      };

      // ffmpeg prints "Duration: N/A" for inputs without a duration in the
      // header (e.g. MediaRecorder WebM). Probe in parallel so the progress bar
      // works for those files too; the stderr value below is a second source.
      probeDuration(inputPath).then((probed) => {
        if (probed && probed > duration) {
          duration = probed;
          emitProgress();
        }
      });

      // Parse stderr for progress
      ffmpegProcess.stderr.on('data', (data) => {
        const output = data.toString();

        // Ring-Buffer: Nur letzte N Zeilen speichern (verhindert Memory-Leak)
        const lines = output.split('\n').filter((line: string) => line.trim());
        stderrLines.push(...lines);
        if (stderrLines.length > MAX_STDERR_LINES) {
          stderrLines.splice(0, stderrLines.length - MAX_STDERR_LINES);
        }

        // Extract duration
        const parsedDuration = parseDurationFromStderr(output);
        if (parsedDuration && parsedDuration > duration) {
          duration = parsedDuration;
        }

        // Extract progress
        const processed = parseProcessedTimeFromStderr(output);
        if (processed !== null) {
          lastProcessed = processed;
          emitProgress();
        }
      });

      ffmpegProcess.on('close', async (code) => {
        finished = true;
        // FIX Problem 5: Streams explizit schließen um Resource-Leaks zu vermeiden
        ffmpegProcess.stdin?.destroy();
        ffmpegProcess.stdout?.destroy();
        ffmpegProcess.stderr?.destroy();
        ffmpegProcess.removeAllListeners();

        if (code === 0) {
          console.log(`[FFmpeg] ✅ Completed: ${jobId}`);
          console.log(`[FFmpeg] Output path: ${finalOutputPath}`);

          // Konvertierte Dateigröße ermitteln
          let convertedFileSize: number | undefined;
          try {
            const stats = await fs.stat(finalOutputPath);
            convertedFileSize = stats.size;
            console.log(
              `[FFmpeg] ✅ Output size: ${(convertedFileSize / 1024 / 1024).toFixed(1)} MB`
            );
          } catch (e) {
            console.error(`[FFmpeg] ❌ Could not get output file size for ${finalOutputPath}:`, e);
          }

          // Auto-Cleanup: Input-Datei nach erfolgreicher Konvertierung löschen
          await this.processManager.cleanupInput(jobId);

          // Prozess aus Registry entfernen
          this.processManager.unregister(jobId);

          broadcastProgress({
            jobId,
            progress: 100,
            status: 'completed',
            downloadUrl: `/api/download/${jobId}`,
            convertedFileSize,
          });
          resolve();
        } else {
          // Nutze Ring-Buffer statt gesamten stderr
          const lastLines = stderrLines.slice(-10).join('\n');
          console.error(`[FFmpeg] ❌ Error: ffmpeg exited with code ${code}`);
          console.error(`[FFmpeg] Last stderr:\n${lastLines}`);

          // Cleanup bei Fehler: Beide Dateien löschen
          const job = this.processManager['activeProcesses'].get(jobId);
          if (job) {
            await this.processManager.cleanupFiles(job);
          }

          // Prozess aus Registry entfernen
          this.processManager.unregister(jobId);

          broadcastProgress({
            jobId,
            progress: 0,
            status: 'error',
            errorCode: this.processManager.consumeTimedOut(jobId) ? 'timeout' : 'failed',
            error: `Conversion failed with code ${code}`,
          });

          reject(new Error(`ffmpeg exited with code ${code}`));
        }
      });

      ffmpegProcess.on('error', async (err) => {
        finished = true;
        console.error(`[FFmpeg] ❌ Process error: ${err.message}`);

        // FIX Problem 5: Streams explizit schließen um Resource-Leaks zu vermeiden
        ffmpegProcess.stdin?.destroy();
        ffmpegProcess.stdout?.destroy();
        ffmpegProcess.stderr?.destroy();
        ffmpegProcess.removeAllListeners();

        // Cleanup bei Fehler: Beide Dateien löschen
        const job = this.processManager['activeProcesses'].get(jobId);
        if (job) {
          await this.processManager.cleanupFiles(job);
        }

        // Prozess aus Registry entfernen
        this.processManager.unregister(jobId);

        broadcastProgress({
          jobId,
          progress: 0,
          status: 'error',
          errorCode: 'failed',
          error: err.message,
        });
        reject(err);
      });
    });
  }
}

const CODECS: Record<VideoFormat, string> = {
  mp4: 'libx264',
  webm: 'libvpx-vp9',
  avi: 'mpeg4',
  mov: 'libx264',
  mkv: 'libx264',
  ts: 'libx264',
};

/** Video-Codec je Zielformat. */
export function getCodec(format: VideoFormat): string {
  return CODECS[format] ?? 'libx264';
}

/**
 * Qualität je Stufe: CRF für H.264/VP9 (kleiner = besser), q:v für MPEG-4 (1–31, kleiner = besser).
 * Jede Stufe hat einen eigenen Wert; Ultra ist die beste.
 */
export const QUALITY_VALUES: Record<VideoQuality, { crf: number; vp9Crf: number; mpeg4Q: number }> =
  {
    low: { crf: 30, vp9Crf: 30, mpeg4Q: 8 },
    medium: { crf: 25, vp9Crf: 25, mpeg4Q: 5 },
    high: { crf: 20, vp9Crf: 20, mpeg4Q: 3 },
    ultra: { crf: 17, vp9Crf: 15, mpeg4Q: 2 },
  };

/** Quellen mit unzuverlässigen Zeitstempeln: dort wird eine feste Bildrate von 30 fps erzwungen. */
const FIXED_FPS_SOURCES = new Set(['.wmv', '.flv']);

/**
 * FFmpeg-Argumente für eine Umwandlung.
 *
 * - Bildrate: bleibt wie im Original (höchstens 60 fps); nur WMV/FLV werden auf 30 fps gebracht.
 * - Pixelformat: immer 8 Bit 4:2:0, damit 10-Bit- (iPhone-HDR) und 4:2:2/4:4:4-Quellen
 *   mit H.264 Baseline funktionieren und das Ergebnis überall abspielbar ist.
 * - Kein festes H.264-Level: x264 wählt es passend zur Auflösung.
 */
export function buildFfmpegArgs(
  options: Pick<ConversionOptions, 'inputPath' | 'outputPath' | 'targetFormat' | 'quality'>
): string[] {
  const { inputPath, outputPath, targetFormat, quality } = options;
  const codec = getCodec(targetFormat);
  const q = QUALITY_VALUES[quality];
  const ext = inputPath.slice(inputPath.lastIndexOf('.')).toLowerCase();

  const args = [
    '-fflags',
    '+genpts', // Zeitstempel erzeugen (WMV)
    '-i',
    inputPath,
    '-y',
    '-threads',
    '0',
  ];

  if (FIXED_FPS_SOURCES.has(ext)) {
    args.push('-r', '30', '-vsync', 'cfr');
  } else {
    args.push('-vsync', 'cfr', '-fpsmax', '60');
  }

  if (targetFormat === 'avi') {
    args.push('-acodec', 'libmp3lame', '-b:a', '128k');
  } else if (targetFormat === 'webm') {
    args.push('-acodec', 'libopus', '-b:a', '128k'); // WebM braucht Opus oder Vorbis
  } else {
    args.push('-acodec', 'aac', '-b:a', '128k');
  }

  args.push('-vcodec', codec, '-b:v', QUALITY_PRESETS[quality].bitrate, '-pix_fmt', 'yuv420p');

  if (codec === 'libx264') {
    args.push(
      '-preset',
      'ultrafast',
      '-tune',
      'zerolatency',
      '-crf',
      String(q.crf),
      '-profile:v',
      'baseline',
      '-bf',
      '0'
    );
  } else if (codec === 'libvpx-vp9') {
    args.push('-deadline', 'realtime', '-cpu-used', '8', '-crf', String(q.vp9Crf), '-row-mt', '1');
  } else if (codec === 'mpeg4') {
    args.push('-q:v', String(q.mpeg4Q));
  }

  if (targetFormat === 'mp4' || targetFormat === 'mov') {
    args.push('-movflags', '+faststart');
  }

  args.push(outputPath);
  return args;
}

import { describe, expect, it } from 'vitest';
import { buildFfmpegArgs, QUALITY_VALUES } from '../services/ffmpeg.service.js';
import { ProcessManagerService } from '../services/process-manager.service.js';
import type { VideoFormat, VideoQuality } from '../types/conversion.js';

const QUALITIES: VideoQuality[] = ['low', 'medium', 'high', 'ultra'];

function args(
  targetFormat: VideoFormat,
  quality: VideoQuality,
  inputPath = 'uploads/upload-1.mov'
) {
  return buildFfmpegArgs({
    inputPath,
    outputPath: `outputs/output-1.${targetFormat}`,
    targetFormat,
    quality,
  });
}

function valueOf(list: string[], flag: string): string | undefined {
  const i = list.indexOf(flag);
  return i === -1 ? undefined : list[i + 1];
}

describe('buildFfmpegArgs – Qualitätsstufen', () => {
  it('jede Stufe hat eigene Werte, Ultra ist die beste (kleinster CRF bzw. q:v)', () => {
    for (const key of ['crf', 'vp9Crf', 'mpeg4Q'] as const) {
      const values = QUALITIES.map((q) => QUALITY_VALUES[q][key]);
      expect(new Set(values).size).toBe(4);
      expect([...values].sort((a, b) => b - a)).toEqual(values);
    }
  });

  it.each(QUALITIES)('H.264 (%s) nutzt den CRF der Stufe', (q) => {
    for (const fmt of ['mp4', 'mov', 'mkv', 'ts'] as const) {
      expect(valueOf(args(fmt, q), '-crf')).toBe(String(QUALITY_VALUES[q].crf));
    }
  });

  it('Ultra ist nicht mehr gleich Niedrig (H.264, VP9, MPEG-4)', () => {
    expect(valueOf(args('mp4', 'ultra'), '-crf')).not.toBe(valueOf(args('mp4', 'low'), '-crf'));
    expect(valueOf(args('webm', 'ultra'), '-crf')).not.toBe(valueOf(args('webm', 'low'), '-crf'));
    expect(valueOf(args('avi', 'ultra'), '-q:v')).not.toBe(valueOf(args('avi', 'low'), '-q:v'));
  });
});

describe('buildFfmpegArgs – Kompatibilität', () => {
  it.each(['mp4', 'webm', 'avi', 'mov', 'mkv', 'ts'] as const)(
    '%s erzwingt 8 Bit 4:2:0 (iPhone-HDR, 10 Bit)',
    (fmt) => {
      expect(valueOf(args(fmt, 'high'), '-pix_fmt')).toBe('yuv420p');
    }
  );

  it('setzt kein festes H.264-Level', () => {
    expect(args('mp4', 'high')).not.toContain('-level');
  });

  it('wählt Codecs und Ton je Format', () => {
    expect(valueOf(args('mp4', 'high'), '-vcodec')).toBe('libx264');
    expect(valueOf(args('webm', 'high'), '-vcodec')).toBe('libvpx-vp9');
    expect(valueOf(args('webm', 'high'), '-acodec')).toBe('libopus');
    expect(valueOf(args('avi', 'high'), '-vcodec')).toBe('mpeg4');
    expect(valueOf(args('avi', 'high'), '-acodec')).toBe('libmp3lame');
    expect(valueOf(args('mkv', 'high'), '-acodec')).toBe('aac');
  });

  it('der Ausgabepfad steht am Ende', () => {
    const list = args('mov', 'medium');
    expect(list[list.length - 1]).toBe('outputs/output-1.mov');
    expect(list).toContain('+faststart');
  });
});

describe('buildFfmpegArgs – Bildrate', () => {
  it('behält die Original-Bildrate (höchstens 60 fps)', () => {
    const list = args('mp4', 'high', 'uploads/upload-1.mp4');
    expect(list).not.toContain('-r');
    expect(valueOf(list, '-fpsmax')).toBe('60');
  });

  it.each(['uploads/upload-1.wmv', 'uploads/upload-1.FLV'])(
    'erzwingt 30 fps nur bei WMV/FLV (%s)',
    (input) => {
      const list = args('mp4', 'high', input);
      expect(valueOf(list, '-r')).toBe('30');
      expect(list).not.toContain('-fpsmax');
    }
  );
});

describe('ProcessManagerService – Zeitüberschreitung', () => {
  it('meldet einen wegen Zeitüberschreitung beendeten Auftrag genau einmal', async () => {
    const pm = new ProcessManagerService();
    const fake = {
      kill: () => true,
      killed: false,
    } as unknown as import('child_process').ChildProcess;
    pm.register('job-1', fake, '/nonexistent/in', '/nonexistent/out', 5);
    await new Promise((r) => setTimeout(r, 30));
    expect(pm.consumeTimedOut('job-1')).toBe(true);
    expect(pm.consumeTimedOut('job-1')).toBe(false);
    expect(pm.isActive('job-1')).toBe(false);
  });
});

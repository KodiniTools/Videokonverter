(function () {
  'use strict';

  var translations = {
    de: {
      faqMoreLink: 'Alle Fragen und Antworten',
      faqUploadTimeQuestion: 'Wie lange dauert der Upload großer Videos?',
      faqUploadTimeAnswer: 'Das hängt vor allem von der Upload-Geschwindigkeit deines Internetanschlusses ab. Eine 5-GB-Datei braucht bei 50 Mbit/s Upload rund 14 Minuten, bei 10 Mbit/s gut eine Stunde. Lass den Tab bis zum Ende des Uploads geöffnet.',
      faqTargetQuestion: 'Welches Zielformat soll ich wählen: MP4, WebM oder MOV?',
      faqTargetAnswer: 'MP4 läuft auf nahezu jedem Smartphone, Fernseher, Browser und Mediaplayer und ist die sicherste Standardwahl. WebM eignet sich für Websites mit kurzen Ladezeiten, MOV wird vor allem im Apple-Umfeld genutzt (macOS, Final Cut).',
      stepsHeading: 'In 3 Schritten zum fertigen Video',
      step1Title: 'Video hochladen',
      step1Text: 'Lege eine oder mehrere Dateien im Ablagefeld ab oder wähle sie aus – bis 5 GB pro Datei.',
      step2Title: 'Format und Qualität wählen',
      step2Text: 'Wähle das Zielformat (MP4, WebM, AVI, MOV, MKV oder TS) und eine der vier Qualitätsstufen.',
      step3Title: 'Konvertieren und herunterladen',
      step3Text: 'Klicke auf Konvertieren, verfolge den Fortschritt live und lade das Ergebnis herunter.',
      relatedHeading: 'Passende Werkzeuge',
      relatedAudioTitle: 'Audio Konverter',
      relatedAudioText: 'Wandle Tonspuren und Musikdateien zwischen MP3, WAV, FLAC und weiteren Formaten um.',
      relatedCutterTitle: 'Audio-Schneider',
      relatedCutterText: 'Schneide Intro, Outro oder Pausen aus deinen Audiodateien auf die Sekunde genau heraus.',
      relatedImageTitle: 'Bildkonverter',
      relatedImageText: 'Erstelle oder konvertiere passende Vorschaubilder (Thumbnails) als JPG, PNG oder WebP.',
      sectionFaq: 'FAQ',
      faqPageTitle: 'Häufige Fragen zum Videokonverter',
      faqPageLead: 'Antworten zu Formaten, Qualität, Upload-Dauer und Datenschutz.',
      faqGroupFiles: 'Dateien und Formate',
      faqGroupConvert: 'Konvertieren',
      faqGroupPrivacy: 'Kosten und Datenschutz',
      faqFormatsQuestion: 'Welche Videoformate und Dateigrößen werden unterstützt?',
      faqFormatsAnswer: 'Du kannst Videos als MP4, WebM, AVI, MOV, MKV, FLV, WMV und TS mit bis zu 5 GB pro Datei hochladen. Umwandeln kannst du in MP4, WebM, AVI, MOV, MKV und TS. Mehrere Videos auf einmal sind möglich; jedes erscheint als eigener Auftrag.',
      faqHowQuestion: 'Wie konvertiere ich MOV in MP4?',
      faqHowStep1: 'Öffne den Konverter und lege die MOV-Datei im Ablagefeld ab oder klicke zum Durchsuchen.',
      faqHowStep2: 'Wähle nach dem Hochladen unter Format: MP4 und unter Qualität: eine Stufe.',
      faqHowStep3: 'Klicke auf Konvertieren. Der Fortschritt wird live angezeigt.',
      faqHowStep4: 'Klicke auf Herunterladen, sobald der Auftrag Fertig zeigt.',
      faqQualityQuestion: 'Was bewirken die vier Qualitätsstufen?',
      faqQualityAnswer: 'Mit den Stufen Niedrig, Mittel, Hoch und Ultra steuerst du das Verhältnis zwischen Bildschärfe und Dateigröße; voreingestellt ist Hoch. Höhere Stufen erhalten feine Details bei höherer Datenrate, niedrigere Stufen verkleinern die Datei deutlich – praktisch für den Versand per E-Mail oder Messenger und für Websites.',
      faqCostQuestion: 'Ist der Videokonverter kostenlos und ohne Wasserzeichen?',
      faqCostAnswer: 'Ja. Du wandelst Videos bis 5 GB kostenlos um, ohne Anmeldung, ohne Werbung und ohne Wasserzeichen im Bild.',
      faqPrivacyQuestion: 'Wo werden meine Videos verarbeitet und wann werden sie gelöscht?',
      faqPrivacyAnswer: 'Große Videos brauchen viel Rechenleistung. Darum wird dein Video verschlüsselt per HTTPS auf unseren Server in Deutschland übertragen (DSGVO-konform) und dort mit FFmpeg, einem freien Videowerkzeug, umgewandelt. Alle Dateien werden spätestens 2 Stunden nach der Verarbeitung automatisch gelöscht; sie werden weder dauerhaft gespeichert noch weitergegeben oder für KI-Training verwendet.',
      faqCtaText: 'Bereit? Lade dein erstes Video hoch.',
      faqCtaLink: 'Zum Konverter',
      metaTitleFaq: 'Videokonverter FAQ – Formate, 5 GB, Datenschutz | KodiniTools',
      metaDescriptionFaq: 'Antworten zum Videokonverter: MP4, MOV, AVI, WebM, MKV und mehr, Dateien bis 5 GB, Qualitätsstufen, Upload-Dauer, Server in Deutschland, kostenlos.',
      sectionHome: 'Startseite',
      sectionApp: 'Konverter',
      appHeading: 'Video-Konverter',
      heroLead: 'Videos direkt online umwandeln – bis 5 GB',
      heroImageAlt: 'Alpiner Bergsee im Videobild mit Schnittzeitleiste und Formatwechsel von MOV zu MP4',
      featuresHeading: 'Funktionen',
      faqHeading: 'Häufige Fragen',
      heroTitle: 'Video konvertieren online',
      heroTitleMain: 'Video konvertieren',
      heroTitleAccent: 'online',
      heroSubtitle: 'Lade dein Video hoch, wähle Zielformat und Qualitätsstufe – die Umwandlung läuft per FFmpeg auf unserem Server in Deutschland, kostenlos und ohne Registrierung.',
      heroCta: 'Jetzt starten',
      feature1Title: 'Serverseitige FFmpeg-Verarbeitung',
      feature1Description: 'Dein Video wird direkt auf unserem Server mit FFmpeg umgewandelt – mit Echtzeit-Fortschrittsanzeige und ohne deinen eigenen Rechner auszulasten. Dateien bis 5 GB.',
      feature2Title: '8 Eingabe- und 6 Zielformate',
      feature2Description: 'Lade MP4, WebM, AVI, MOV, MKV, FLV, WMV oder TS hoch und wandle in MP4, WebM, AVI, MOV, MKV oder TS um. Vier Qualitätsstufen steuern Bildschärfe und Dateigröße.',
      feature3Title: 'Datenschutz: Server in Deutschland',
      feature3Description: 'Übertragung verschlüsselt per HTTPS, Verarbeitung auf unserem Server in Deutschland (DSGVO-konform). Alle Dateien werden spätestens nach 2 Stunden automatisch gelöscht, nicht dauerhaft gespeichert und nicht weitergegeben.',
      backToHome: 'Zur Startseite',
      connected: 'Verbunden',
      disconnected: 'Getrennt',
      notVideoFile: 'Keine Videodatei',
      uploadFailed: 'Hochladen fehlgeschlagen',
      uploadingText: 'Wird hochgeladen...',
      dropFilesHere: 'Videodateien hier ablegen',
      orClickToBrowse: 'oder klicken zum Durchsuchen',
      supportedFormats: 'Unterstützt: MP4, WebM, AVI, MOV, MKV, FLV, WMV, TS (Max: 5 GB)',
      statusUploading: 'Hochladen...',
      statusUploaded: 'Bereit zur Konvertierung',
      statusPending: 'Warten...',
      statusProcessing: 'Konvertierung...',
      statusCompleted: 'Fertig',
      statusError: 'Fehler',
      formatLabel: 'Format:',
      qualityLabel: 'Qualität:',
      startingConversion: 'Wird gestartet...',
      convert: 'Konvertieren',
      download: 'Herunterladen',
      remove: 'Entfernen',
      qualityLow: 'Niedrig',
      qualityMedium: 'Mittel',
      qualityHigh: 'Hoch',
      qualityUltra: 'Ultra',
      conversionQueue: 'Konvertierungswarteschlange',
      fileTooLarge: 'Datei zu groß. Max: 5 GB',
      uploadFailedError: 'Upload fehlgeschlagen',
      uploadError: 'Upload-Fehler',
      uploadAborted: 'Upload abgebrochen',
      jobNotFound: 'Job nicht gefunden oder nicht bereit',
      conversionFailed: 'Konvertierung fehlgeschlagen',
      downloadError: 'Download fehlgeschlagen',
      rateLimited: 'Zu viele Anfragen in kurzer Zeit. Bitte versuche es in einigen Minuten erneut.',
      serverFull: 'Auf dem Server ist gerade zu wenig Speicherplatz frei. Bitte versuche es später erneut.',
      uploadExpired: 'Die hochgeladene Datei ist nicht mehr auf dem Server. Bitte lade das Video erneut hoch.',
      conversionFailedFile: 'Konvertierung fehlgeschlagen. Die Datei ist beschädigt oder wird nicht unterstützt.',
      conversionTimeout: 'Die Konvertierung hat länger als 1 Stunde gedauert und wurde abgebrochen.',
      videoFileType: 'Videodatei',

      // SEO Meta
      metaTitle: 'Video konvertieren online \u2013 MP4, MOV, AVI, WebM | KodiniTools',
      metaDescription: 'Video konvertieren online und kostenlos: MOV in MP4, AVI in MP4, WebM in MP4, MKV, FLV, WMV und TS. Große Dateien bis 5 GB, ohne Installation und Anmeldung.',
      metaTitleConverter: 'Video konvertieren \u2013 Kostenloser Online Video Converter',
      metaDescriptionConverter: 'Video jetzt konvertieren: Datei hochladen, Format und Qualit\u00e4t w\u00e4hlen, fertig. MP4, WebM, AVI, MOV, MKV, TS. Bis zu 5 GB, kostenlos und ohne Anmeldung.'
    },
    en: {
      faqMoreLink: 'All questions and answers',
      faqUploadTimeQuestion: 'How long does uploading a large video take?',
      faqUploadTimeAnswer: 'That mostly depends on the upload speed of your internet connection. A 5 GB file takes about 14 minutes at 50 Mbit/s upload and a little over an hour at 10 Mbit/s. Keep the tab open until the upload has finished.',
      faqTargetQuestion: 'Which target format should I choose: MP4, WebM or MOV?',
      faqTargetAnswer: 'MP4 plays on almost every smartphone, TV, browser and media player and is the safest default. WebM suits websites that need short loading times, MOV is mostly used in the Apple world (macOS, Final Cut).',
      stepsHeading: 'Your finished video in 3 steps',
      step1Title: 'Upload your video',
      step1Text: 'Drop one or more files into the drop zone or select them – up to 5 GB per file.',
      step2Title: 'Choose format and quality',
      step2Text: 'Choose the target format (MP4, WebM, AVI, MOV, MKV or TS) and one of the four quality levels.',
      step3Title: 'Convert and download',
      step3Text: 'Click Convert, follow the progress live and download the result.',
      relatedHeading: 'Related tools',
      relatedAudioTitle: 'Audio Converter',
      relatedAudioText: 'Convert soundtracks and music files between MP3, WAV, FLAC and other formats.',
      relatedCutterTitle: 'Audio Cutter',
      relatedCutterText: 'Cut intros, outros or pauses out of your audio files to the second.',
      relatedImageTitle: 'Image Converter',
      relatedImageText: 'Create or convert matching preview images (thumbnails) as JPG, PNG or WebP.',
      sectionFaq: 'FAQ',
      faqPageTitle: 'Video Converter FAQ',
      faqPageLead: 'Answers about formats, quality, upload time and privacy.',
      faqGroupFiles: 'Files and formats',
      faqGroupConvert: 'Converting',
      faqGroupPrivacy: 'Cost and privacy',
      faqFormatsQuestion: 'Which video formats and file sizes are supported?',
      faqFormatsAnswer: 'You can upload MP4, WebM, AVI, MOV, MKV, FLV, WMV and TS videos up to 5 GB per file. You can convert to MP4, WebM, AVI, MOV, MKV and TS. Several videos at once are fine; each one becomes its own job.',
      faqHowQuestion: 'How do I convert MOV to MP4?',
      faqHowStep1: 'Open the converter and drop the MOV file into the drop zone, or click to browse.',
      faqHowStep2: 'After the upload, choose MP4 under Format: and a level under Quality:.',
      faqHowStep3: 'Click Convert. Progress is shown live.',
      faqHowStep4: 'Click Download as soon as the job shows Completed.',
      faqQualityQuestion: 'What do the four quality levels do?',
      faqQualityAnswer: 'Low, Medium, High and Ultra set the balance between sharpness and file size; High is preselected. Higher levels keep fine detail at a higher data rate, lower levels make the file much smaller – handy for email, messengers and websites.',
      faqCostQuestion: 'Is the Video Converter free and without watermark?',
      faqCostAnswer: 'Yes. You convert videos up to 5 GB for free, without registration, without ads and without a watermark in the picture.',
      faqPrivacyQuestion: 'Where are my videos processed and when are they deleted?',
      faqPrivacyAnswer: 'Large videos need a lot of computing power. So your video is sent encrypted over HTTPS to our server in Germany (GDPR compliant) and converted there with FFmpeg, a free video tool. All files are deleted automatically no later than 2 hours after processing; they are not stored permanently, not shared and not used for AI training.',
      faqCtaText: 'Ready? Upload your first video.',
      faqCtaLink: 'Open the converter',
      metaTitleFaq: 'Video Converter FAQ – Formats, 5 GB, Privacy | KodiniTools',
      metaDescriptionFaq: 'Answers about the Video Converter: MP4, MOV, AVI, WebM, MKV and more, files up to 5 GB, quality levels, upload time, server in Germany, free.',
      sectionHome: 'Home',
      sectionApp: 'Converter',
      appHeading: 'Video Converter',
      heroLead: 'Convert videos online – up to 5 GB',
      heroImageAlt: 'Alpine lake video frame with an editing timeline and a MOV to MP4 conversion',
      featuresHeading: 'Features',
      faqHeading: 'Frequently asked questions',
      heroTitle: 'Video Converter Online',
      heroTitleMain: 'Video Converter',
      heroTitleAccent: 'Online',
      heroSubtitle: 'Upload your video, choose target format and quality level – the conversion runs with FFmpeg on our server in Germany, free and without registration.',
      heroCta: 'Get Started',
      feature1Title: 'Server-side FFmpeg processing',
      feature1Description: 'Your video is converted with FFmpeg directly on our server – with real-time progress and without loading your own computer. Files up to 5 GB.',
      feature2Title: '8 input and 6 output formats',
      feature2Description: 'Upload MP4, WebM, AVI, MOV, MKV, FLV, WMV or TS and convert to MP4, WebM, AVI, MOV, MKV or TS. Four quality levels set sharpness and file size.',
      feature3Title: 'Privacy: server in Germany',
      feature3Description: 'Encrypted transfer over HTTPS, processing on our server in Germany (GDPR compliant). All files are deleted automatically after 2 hours at the latest, not stored permanently and not shared.',
      backToHome: 'Back to Home',
      connected: 'Connected',
      disconnected: 'Disconnected',
      notVideoFile: 'Not a video file',
      uploadFailed: 'Upload failed',
      uploadingText: 'Uploading...',
      dropFilesHere: 'Drop video files here',
      orClickToBrowse: 'or click to browse',
      supportedFormats: 'Supported: MP4, WebM, AVI, MOV, MKV, FLV, WMV, TS (Max: 5 GB)',
      statusUploading: 'Uploading...',
      statusUploaded: 'Ready to convert',
      statusPending: 'Waiting...',
      statusProcessing: 'Converting...',
      statusCompleted: 'Completed',
      statusError: 'Error',
      formatLabel: 'Format:',
      qualityLabel: 'Quality:',
      startingConversion: 'Starting...',
      convert: 'Convert',
      download: 'Download',
      remove: 'Remove',
      qualityLow: 'Low',
      qualityMedium: 'Medium',
      qualityHigh: 'High',
      qualityUltra: 'Ultra',
      conversionQueue: 'Conversion Queue',
      fileTooLarge: 'File too large. Max: 5 GB',
      uploadFailedError: 'Upload failed',
      uploadError: 'Upload error',
      uploadAborted: 'Upload aborted',
      jobNotFound: 'Job not found or not ready',
      conversionFailed: 'Conversion failed',
      downloadError: 'Download failed',
      rateLimited: 'Too many requests in a short time. Please try again in a few minutes.',
      serverFull: 'The server is currently short of storage space. Please try again later.',
      uploadExpired: 'The uploaded file is no longer on the server. Please upload the video again.',
      conversionFailedFile: 'Conversion failed. The file is damaged or not supported.',
      conversionTimeout: 'The conversion took longer than 1 hour and was cancelled.',
      videoFileType: 'Video file',

      // SEO Meta
      metaTitle: 'Video Converter Online \u2013 MP4, MOV, AVI, WebM | KodiniTools',
      metaDescription: 'Free online video converter: MOV to MP4, AVI to MP4, WebM to MP4, MKV, FLV, WMV and TS. Large files up to 5 GB, no installation and no registration.',
      metaTitleConverter: 'Convert Video \u2013 Free Online Video Converter',
      metaDescriptionConverter: 'Convert your video now: upload file, choose format and quality, done. MP4, WebM, AVI, MOV, MKV, TS. Up to 5 GB, free and no registration.'
    }
  };

  function isLocale(value) {
    return value === 'de' || value === 'en';
  }

  function readStoredLocale() {
    try {
      return localStorage.getItem('locale');
    } catch (e) {
      return null;
    }
  }

  // ?lang=de|en (englische URL, hreflang-Ziel) hat Vorrang vor der gespeicherten
  // Sprache. Speichern, damit die SSI-Navigation (liest 'locale' bei
  // DOMContentLoaded) dieselbe Sprache zeigt.
  var urlLocale = new URLSearchParams(location.search).get('lang');
  var currentLocale = isLocale(urlLocale) ? urlLocale : readStoredLocale();
  if (!isLocale(currentLocale)) {
    currentLocale = 'de';
  }
  if (isLocale(urlLocale)) {
    try {
      localStorage.setItem('locale', urlLocale);
    } catch (e) {
      // Speicher gesperrt: Sprache gilt nur für diesen Aufruf
    }
  }

  // Seiten-URL ohne Parameter aus dem statischen Canonical (Deutsch).
  var canonicalEl = document.querySelector('link[rel="canonical"]');
  var pageUrl = canonicalEl ? canonicalEl.getAttribute('href').split('?')[0] : null;

  /** Deutsch ohne Parameter, Englisch mit ?lang=en. */
  function localizedUrl(lang) {
    return lang === 'en' ? pageUrl + '?lang=en' : pageUrl;
  }

  function t(key) {
    return (translations[currentLocale] && translations[currentLocale][key]) || key;
  }

  function applyTranslations() {
    var elements = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < elements.length; i++) {
      var key = elements[i].getAttribute('data-i18n');
      elements[i].textContent = t(key);
    }
    var titleElements = document.querySelectorAll('[data-i18n-title]');
    for (var j = 0; j < titleElements.length; j++) {
      var titleKey = titleElements[j].getAttribute('data-i18n-title');
      titleElements[j].setAttribute('title', t(titleKey));
    }
    document.querySelectorAll('[data-i18n-alt]').forEach(function (element) {
      element.setAttribute('alt', t(element.getAttribute('data-i18n-alt')));
    });
    document.documentElement.lang = currentLocale;

    // Update <title> and <meta> tags for SEO i18n sync
    var isConverterPage = /\/(?:app(?:\/index(?:\.en)?\.html)?\/?|converter(?:\.en)?\.html)$/.test(location.pathname);
    var isFaqPage = /\/faq(?:\/(?:index(?:\.en)?\.html)?)?$/.test(location.pathname);
    var pageTitle = t(isFaqPage ? 'metaTitleFaq' : isConverterPage ? 'metaTitleConverter' : 'metaTitle');
    var pageDescription = t(
      isFaqPage ? 'metaDescriptionFaq' : isConverterPage ? 'metaDescriptionConverter' : 'metaDescription'
    );
    document.title = pageTitle;

    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', pageDescription);
    }

    // Update Open Graph tags if present
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', pageDescription);
    // Canonical und og:url je Sprache (hreflang steht statisch im HTML)
    if (pageUrl) {
      canonicalEl.setAttribute('href', localizedUrl(currentLocale));
      var ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', localizedUrl(currentLocale));
    }
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', currentLocale === 'de' ? 'de_DE' : 'en_US');

    var ogAlternateLocale = document.querySelector('meta[property="og:locale:alternate"]');
    if (ogAlternateLocale) ogAlternateLocale.setAttribute('content', currentLocale === 'de' ? 'en_US' : 'de_DE');

    // Update Twitter tags if present
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', pageTitle);
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', pageDescription);

    // Notify dynamically rendered UI (e.g. the conversion queue) so it can
    // re-render its texts in the new locale.
    window.dispatchEvent(new CustomEvent('i18n-applied', { detail: { locale: currentLocale } }));
  }

  function setLocale(lang) {
    if (lang === 'de' || lang === 'en') {
      currentLocale = lang;
      localStorage.setItem('locale', lang);
      applyTranslations();
    }
  }

  // Listen for language changes from the SSI global navigation
  window.addEventListener('locale-changed', function (e) {
    var lang = e.detail && e.detail.locale;
    setLocale(lang);
  });

  // Apply on load
  applyTranslations();

  // Expose for converter.js
  window.AppI18n = {
    t: t,
    getLocale: function () { return currentLocale; },
    setLocale: setLocale,
    applyTranslations: applyTranslations
  };
})();

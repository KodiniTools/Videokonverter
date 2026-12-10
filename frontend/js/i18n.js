(function () {
  'use strict';

  var translations = {
    de: {
      sectionFaq: 'FAQ',
      faqPageTitle: 'Häufige Fragen zum Video-Konverter',
      faqPageLead: 'Antworten zu Formaten, Dateigröße, Qualität und Datenschutz.',
      faqGroupFiles: 'Dateien und Formate',
      faqGroupConvert: 'Konvertieren',
      faqGroupPrivacy: 'Kosten und Datenschutz',
      faqFormatsQuestion: 'Welche Videoformate kann ich konvertieren?',
      faqFormatsAnswer: 'Sie können MP4, WebM, AVI, MOV, MKV, FLV, WMV und TS hochladen. Als Zielformat stehen MP4, WebM, AVI, MOV, MKV und TS zur Wahl.',
      faqSizeQuestion: 'Wie groß darf ein Video sein?',
      faqSizeAnswer: 'Jede Datei darf bis zu 5 GB groß sein. Sie können auch mehrere Videos auf einmal ablegen; jedes erscheint als eigener Auftrag in der Warteschlange.',
      faqHowQuestion: 'Wie konvertiere ich MOV in MP4?',
      faqHowStep1: 'Öffnen Sie den Konverter und legen Sie die MOV-Datei im Ablagefeld ab oder klicken Sie zum Durchsuchen.',
      faqHowStep2: 'Wählen Sie nach dem Hochladen unter Format: MP4 und unter Qualität: eine Stufe.',
      faqHowStep3: 'Klicken Sie auf Konvertieren. Der Fortschritt wird live angezeigt.',
      faqHowStep4: 'Klicken Sie auf Herunterladen, sobald der Auftrag Fertig zeigt.',
      faqQualityQuestion: 'Welche Qualitätsstufe soll ich wählen?',
      faqQualityAnswer: 'Es gibt die Stufen Niedrig, Mittel, Hoch und Ultra; voreingestellt ist Hoch. Niedrige Stufen ergeben kleinere Dateien, höhere Stufen eine bessere Bildqualität bei größeren Dateien.',
      faqCostQuestion: 'Ist der Video-Konverter kostenlos?',
      faqCostAnswer: 'Ja. Sie brauchen kein Konto, keine E-Mail-Adresse und keine Installation, und es gibt keine Werbung.',
      faqPrivacyQuestion: 'Was passiert mit meinen Videos?',
      faqPrivacyAnswer: 'Die Videos werden verschlüsselt (TLS) auf unseren Server in Deutschland übertragen und dort automatisch mit FFmpeg, einem freien Videowerkzeug, konvertiert. Niemand sichtet die Dateien, und sie werden nicht für KI-Training verwendet. Quelldatei und Ergebnis werden spätestens nach 12 Stunden automatisch gelöscht.',
      faqCtaText: 'Bereit? Laden Sie Ihr erstes Video hoch.',
      faqCtaLink: 'Zum Konverter',
      metaTitleFaq: 'Video-Konverter FAQ – Formate, 5 GB, Datenschutz | KodiniTools',
      metaDescriptionFaq: 'Antworten zum Video-Konverter: Formate MP4, MOV, AVI, WebM, MKV und mehr, Dateien bis 5 GB, Qualitätsstufen, kostenlos und ohne Anmeldung.',
      sectionHome: 'Startseite',
      sectionApp: 'Konverter',
      appHeading: 'Video-Konverter',
      heroLead: 'Videos ins passende Format bringen',
      heroImageAlt: 'Alpiner Bergsee im Videobild mit Schnittzeitleiste und Formatwechsel von MOV zu MP4',
      featuresHeading: 'Funktionen',
      faqHeading: 'Häufige Fragen',
      faqUploadQuestion: 'Welche Videos kann ich hochladen?',
      faqUploadAnswer: 'MP4, WebM, AVI, MOV, MKV, FLV, WMV und TS mit bis zu 5 GB pro Datei.',
      faqServerQuestion: 'Wo werden Videos konvertiert?',
      faqServerAnswer: 'Die Videos werden zur Konvertierung auf den Server hochgeladen und dort mit FFmpeg verarbeitet.',
      heroTitle: 'Video konvertieren online',
      heroTitleMain: 'Video konvertieren',
      heroTitleAccent: 'online',
      heroSubtitle: 'Laden Sie Ihr Video hoch, wählen Sie das Zielformat und wir konvertieren es auf unserem Server – kostenlos und ohne Installation.',
      heroCta: 'Jetzt starten',
      feature1Title: 'Blitzschnelle Konvertierung',
      feature1Description: 'Unsere serverbasierte FFmpeg-Technologie konvertiert Videos in Rekordzeit. Unterstützt Dateien bis zu 5 GB mit Echtzeit-Fortschrittsanzeige.',
      feature2Title: 'Vielfältige Formate',
      feature2Description: 'Laden Sie MP4, WebM, AVI, MOV, MKV, FLV, WMV oder TS hoch und wandeln Sie in MP4, WebM, AVI, MOV, MKV oder TS um. Vier Qualitätsstufen zur Auswahl.',
      feature3Title: 'Einfach & Sicher',
      feature3Description: 'Drag & Drop-Upload, intuitive Bedienung und automatische Löschung spätestens nach 12 Stunden. Keine Anmeldung erforderlich.',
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
      rateLimited: 'Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es in einigen Minuten erneut.',
      serverFull: 'Auf dem Server ist gerade zu wenig Speicherplatz frei. Bitte versuchen Sie es später erneut.',
      uploadExpired: 'Die hochgeladene Datei ist nicht mehr auf dem Server. Bitte laden Sie das Video erneut hoch.',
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
      sectionFaq: 'FAQ',
      faqPageTitle: 'Video Converter FAQ',
      faqPageLead: 'Answers about formats, file size, quality and privacy.',
      faqGroupFiles: 'Files and formats',
      faqGroupConvert: 'Converting',
      faqGroupPrivacy: 'Cost and privacy',
      faqFormatsQuestion: 'Which video formats can I convert?',
      faqFormatsAnswer: 'You can upload MP4, WebM, AVI, MOV, MKV, FLV, WMV and TS. You can convert to MP4, WebM, AVI, MOV, MKV and TS.',
      faqSizeQuestion: 'How large can a video be?',
      faqSizeAnswer: 'Each file can be up to 5 GB. You can also drop several videos at once; each one appears as its own job in the queue.',
      faqHowQuestion: 'How do I convert MOV to MP4?',
      faqHowStep1: 'Open the converter and drop the MOV file into the drop zone, or click to browse.',
      faqHowStep2: 'After the upload, choose MP4 under Format: and a level under Quality:.',
      faqHowStep3: 'Click Convert. Progress is shown live.',
      faqHowStep4: 'Click Download as soon as the job shows Done.',
      faqQualityQuestion: 'Which quality level should I choose?',
      faqQualityAnswer: 'The levels are Low, Medium, High and Ultra; High is preselected. Lower levels give smaller files, higher levels give better picture quality and larger files.',
      faqCostQuestion: 'Is the Video Converter free?',
      faqCostAnswer: 'Yes. You need no account, no email address and no installation, and there are no ads.',
      faqPrivacyQuestion: 'What happens to my videos?',
      faqPrivacyAnswer: 'Your videos are sent encrypted (TLS) to our server in Germany and converted automatically with FFmpeg, a free video tool. Nobody looks at the files, and they are not used for AI training. The source file and the result are deleted automatically after 12 hours at the latest.',
      faqCtaText: 'Ready? Upload your first video.',
      faqCtaLink: 'Open the converter',
      metaTitleFaq: 'Video Converter FAQ – Formats, 5 GB, Privacy | KodiniTools',
      metaDescriptionFaq: 'Answers about the Video Converter: MP4, MOV, AVI, WebM, MKV and more, files up to 5 GB, quality levels, free and without registration.',
      sectionHome: 'Home',
      sectionApp: 'Converter',
      appHeading: 'Video Converter',
      heroLead: 'Put your videos in the right format',
      heroImageAlt: 'Alpine lake video frame with an editing timeline and a MOV to MP4 conversion',
      featuresHeading: 'Features',
      faqHeading: 'Frequently asked questions',
      faqUploadQuestion: 'Which video formats can I upload?',
      faqUploadAnswer: 'MP4, WebM, AVI, MOV, MKV, FLV, WMV and TS up to 5 GB per file.',
      faqServerQuestion: 'Where are videos converted?',
      faqServerAnswer: 'Videos are uploaded to the server and converted there with FFmpeg.',
      heroTitle: 'Video Converter Online',
      heroTitleMain: 'Video Converter',
      heroTitleAccent: 'Online',
      heroSubtitle: 'Upload your video, choose the target format and we convert it on our server – free and without installation.',
      heroCta: 'Get Started',
      feature1Title: 'Lightning-Fast Conversion',
      feature1Description: 'Our server-based FFmpeg technology converts videos in record time. Supports files up to 5 GB with real-time progress tracking.',
      feature2Title: 'Multiple Formats',
      feature2Description: 'Upload MP4, WebM, AVI, MOV, MKV, FLV, WMV or TS and convert to MP4, WebM, AVI, MOV, MKV or TS. Four quality levels to choose from.',
      feature3Title: 'Simple & Secure',
      feature3Description: 'Drag & drop upload, intuitive interface and automatic deletion after 12 hours at the latest. No registration required.',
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

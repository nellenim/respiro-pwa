(() => {
  'use strict';

  const STORAGE_KEY = 'respiro-preferences';
  const COLOR_SCHEME_KEY = 'color-scheme';

  const MIN_MS = 60 * 1000;
  const HOUR_MS = 60 * MIN_MS;
  const DAY_MS = 24 * HOUR_MS;

  const STRINGS = {
    cs: {
      appTitle: 'Respiro',
      tabDashboard: 'Přehled',
      tabHealth: 'Zdraví',
      navAria: 'Hlavní navigace',
      settingsTitle: 'Nastavení',
      backDesc: 'Zpět',
      settingsDesc: 'Nastavení',
      smokeFreeTitle: 'Jste bez cigarety',
      daysLabel: 'dní',
      hoursLabel: 'hodin',
      timeFormat: (m, s) => `${m} minut, ${s} sekund`,
      savedLabel: 'Ušetřeno',
      unsmokedLabel: (n) => `(nevykouřeno: ${n} ks)`,
      slipsDeductedLabel: (n) => `(po odečtení ${n} cigaret při uklouznutí)`,
      cigUnits: 'ks',
      logSlipBtn: 'Uklouzl(a) jsem / Restart',
      slipHistoryTitle: 'Historie uklouznutí',
      noSlipsMessage: 'Žádné zaznamenané prohřešky. Skvělá práce, jen tak dál!',
      healthMilestonesTitle: 'Zdravotní pokroky',
      statusCompleted: 'Splněno',
      statusInProgress: 'Probíhá',
      dateButtonLabel: 'Datum a čas posledního kouření',
      inputCigsLabel: 'Vykouřených cigaret denně',
      inputPriceLabel: 'Cena za krabičku (Kč)',
      btnSaveChanges: 'Uložit změny',
      btnSaveAndStart: 'Uložit a začít',
      welcomeText: 'Vítejte!\nProsím, nastavte údaje v nastavení.',
      btnGoToSettings: 'Přejít do nastavení',
      dialogTitle: 'Zaznamenat aktivitu',
      dialogQuestion: 'Uklouzl(a) jste a vykouřil(a) cigaretu?',
      dialogMinusDesc: 'Snížit počet',
      dialogPlusDesc: 'Zvýšit počet',
      dialogLogBtn: (n) => `Zapsat uklouznutí (${n} ks)`,
      dialogRestartBtn: 'Restartovat celou cestu',
      dialogConfirmTitle: 'Restartovat cestu?',
      dialogConfirmText: 'Opravdu chcete restartovat celou cestu? Tímto se resetuje čas odvykání na aktuální okamžik a vymaže se celá historie uklouznutí.',
      dialogConfirmBtn: 'Ano, restartovat',
      dialogCancelBtn: 'Zpět',
      dialogCloseBtn: 'Zavřít',
      langSectionTitle: 'Jazyk',
      themeSectionTitle: 'Motiv',
      themeSystem: (current) => `Systém (${current})`,
      themeLight: 'Světlý',
      themeDark: 'Tmavý',
      remainingLessMin: 'Méně než minuta',
      remainingMin: (n) => `Zbývá ${n} min`,
      remainingHours: (n) => `Zbývá ${n} hod`,
      remainingDays: (n) => `Zbývá ${n} dní`,
      remainingMonths: (n) => `Zbývá ${n} měsíců`,
      errCigs: 'Zadejte kladné celé číslo (např. 15).',
      errPrice: 'Zadejte platnou cenu větší než 0 (např. 150).',
      errDate: 'Zvolte platné datum a čas v minulosti nebo přítomnosti.',
      backupTitle: 'Záloha dat',
      backupDesc: 'Data jsou uložena pouze v tomto telefonu. Zde si je můžete zazálohovat do souboru nebo obnovit.',
      btnExport: 'Exportovat zálohu',
      btnImport: 'Obnovit ze zálohy',
      backupExported: 'Záloha byla stažena.',
      backupImported: 'Data byla úspěšně obnovena.',
      backupError: 'Nepodařilo se načíst záložní soubor.',
      milestones: [
        { name: '20 minut', durationMs: 20 * MIN_MS, description: 'Krevní tlak a tep se vrací k normálu.' },
        { name: '8 hodin', durationMs: 8 * HOUR_MS, description: 'Hladina kyslíku v krvi se vrací k normálu, hladina oxidu uhelnatého klesá na polovinu.' },
        { name: '12 hodin', durationMs: 12 * HOUR_MS, description: 'Hladina oxidu uhelnatého v krvi klesá na zcela normální úroveň.' },
        { name: '24 hodin', durationMs: 24 * HOUR_MS, description: 'Oxid uhelnatý je vyloučen z těla, plíce se začínají čistit.' },
        { name: '48 hodin', durationMs: 48 * HOUR_MS, description: 'Nikotin je zcela vyloučen z těla, výrazně se zlepšuje chuť a čich.' },
        { name: '72 hodin', durationMs: 72 * HOUR_MS, description: 'Dýchání je snazší, průdušky se uvolňují, zvyšuje se celková energie.' },
        { name: '1 týden', durationMs: 7 * DAY_MS, description: 'Fyzická závislost mizí, tělo překonalo nejhorší abstinenční příznaky.' },
        { name: '10 dní', durationMs: 10 * DAY_MS, description: 'Fyzické bažení je pryč, řasinky v dýchacích cestách začínají regenerovat.' },
        { name: '2 týdny', durationMs: 14 * DAY_MS, description: 'Krevní oběh se zlepšuje, dásně a zuby se začínají hojit.' },
        { name: '3 týdny', durationMs: 21 * DAY_MS, description: 'Hladina HDL (správného) cholesterolu v krvi se začíná zvyšovat a stabilizovat.' },
        { name: '1 měsíc', durationMs: 30 * DAY_MS, description: 'Plíce začínají obnovovat samočistící schopnost. Pleť je čistější a zdravější.' },
        { name: '2 měsíce', durationMs: 60 * DAY_MS, description: 'Citlivost na inzulin se zlepšila a riziko diabetu 2. typu klesá. Kosti a svaly jsou silnější.' },
        { name: '3 měsíce', durationMs: 90 * DAY_MS, description: 'Funkce plic se zlepšila o 30 %; dásně jsou zdravější, klesá riziko krvácení a zánětů.' },
        { name: '6 měsíců', durationMs: 180 * DAY_MS, description: 'Řasinky v plicích jsou regenerované, zuby se méně zabarvují a klesá riziko paradontózy.' },
        { name: '9 měsíců', durationMs: 270 * DAY_MS, description: 'Plíce fungují mnohem efektivněji, výrazně klesá náchylnost k infekcím.' },
        { name: '1 rok', durationMs: 365 * DAY_MS, description: 'Riziko srdečních onemocnění klesá na polovinu ve srovnání s kuřákem.' },
        { name: '5 let', durationMs: 5 * 365 * DAY_MS, description: 'Riziko mrtvice se snižuje na úroveň nekuřáka.' },
        { name: '10 let', durationMs: 10 * 365 * DAY_MS, description: 'Riziko rakoviny plic klesá na polovinu ve srovnání s kuřákem.' },
        { name: '15 let', durationMs: 15 * 365 * DAY_MS, description: 'Riziko srdečních onemocnění je na úrovni celoživotního nekuřáka.' }
      ],
      tipsPhase1: [
        'Při chuti na cigaretu se 10x zhluboka nadechni a vypij sklenici studené vody. Bažení trvá jen pár minut.',
        'Zbav se všech zapalovačů, popelníků a zbytků cigaret v okolí. Co nemáš na očích, to tě nebude pokoušet.',
        'Právě teď se tvůj krevní tlak a tep vrací k normálním hodnotám. První velký krok je za tebou!'
      ],
      tipsPhase2: [
        'Tělo se čistí od nikotinu. Můžeš cítit neklid – zkus to rozchodit, dát si sprchu nebo zaměstnat ruce antistresovým míčkem.',
        'Chuť na cigaretu přichází ve vlnách. Každá vlna trvá průměrně jen 3 až 5 minut. Zaměstnej na tu chvíli mysl něčím jiným.',
        'Hladina oxidu uhelnatého v tvé krvi klesla na nulu. Tvoje orgány mají konečně plný přísun kyslíku!'
      ],
      tipsPhase3: [
        'Fyzický absťák slábne, teď bojuješ se zvyky. Změň rutinu: pokud jsi kouřil(a) po kávě, dej si místo ní raději čaj.',
        'Ušetřené peníze si dávej virtuálně (nebo reálně) stranou. Brzy za ně bude super odměna za tvoji pevnou vůli.',
        'Pokud máš nutkání si zapálit, zkus žvýkačku, mátový bonbon nebo si vyčisti zuby. Svěží dech snižuje chuť na kouření.'
      ],
      tipsPhase4: [
        'Tvá chuť a čich se výrazně zlepšily. Vychutnej si jídlo a vůně, které jsi dříve tak intenzivně nevnímal(a).',
        'Cítíš více energie? Tvoje plíce se začínají čistit a průdušky se uvolňují. Zkus lehký sport nebo delší procházku.',
        'Vyhýbej se zakouřenému prostředí a lidem, kteří tě v kouření nepodporují. Tvoje zdraví je na prvním místě.'
      ],
      tipsPhase5: [
        'Může se objevit kašel. Neboj se, plíce se čistí a řasinky odvádí starý hlen a nečistoty pryč. Je to zdravý proces!',
        'Tvoje pleť dostává více kyslíku, je jasnější a zdravější. Zlepšuje se také prokrvení dásní a zubů.'
      ],
      tipsPhase6: [
        'Krevní oběh v celém těle se zlepšil. Tvoje srdce bije klidněji a sportování je pro tebe mnohem snazší.',
        "Pozor na past 'jen jednu si dám'. Mozek tě může zkoušet oklamat, ale jediná cigareta by tě vrátila zpět na začátek.",
        'Měsíc nekouření zvyšuje šanci na trvalý úspěch až pětinásobně. Už teď jsi vítěz nad zvykem.',
        'Při stresu už nehledej cigaretu. Zkus si zacvičit, pustit hudbu nebo si promluvit s blízkým člověkem. Stres pomine sám.'
      ],
      tipsPhase7: [
        'Gratulujeme! Tvoje tělo se zbavilo největších rizik. Dýcháš naplno a tvůj život má novou kvalitu.',
        'Přemýšlíš ještě občas o cigaretě? To je normální. Jen si připomeň, jak těžké byly první dny a jak daleko jsi došel/došla.',
        'Za ušetřené peníze si dopřej něco, co ti udělá opravdovou radost. Zasloužíš si to za svou neuvěřitelnou vytrvalost!'
      ]
    },
    en: {
      appTitle: 'Respiro',
      tabDashboard: 'Dashboard',
      tabHealth: 'Health',
      navAria: 'Main navigation',
      settingsTitle: 'Settings',
      backDesc: 'Back',
      settingsDesc: 'Settings',
      smokeFreeTitle: 'You are smoke-free',
      daysLabel: 'days',
      hoursLabel: 'hours',
      timeFormat: (m, s) => `${m} minutes, ${s} seconds`,
      savedLabel: 'Saved',
      unsmokedLabel: (n) => `(unsmoked: ${n} pcs)`,
      slipsDeductedLabel: (n) => `(after deducting ${n} cigarettes from slips)`,
      cigUnits: 'pcs',
      logSlipBtn: 'I slipped / Restart',
      slipHistoryTitle: 'Slip History',
      noSlipsMessage: 'No logged slips. Great job, keep it up!',
      healthMilestonesTitle: 'Health Milestones',
      statusCompleted: 'Completed',
      statusInProgress: 'In Progress',
      dateButtonLabel: 'Quit Date & Time',
      inputCigsLabel: 'Cigarettes smoked per day',
      inputPriceLabel: 'Price per pack (Kč)',
      btnSaveChanges: 'Save Changes',
      btnSaveAndStart: 'Save and Start',
      welcomeText: 'Welcome!\nPlease configure settings to begin.',
      btnGoToSettings: 'Go to Settings',
      dialogTitle: 'Log Activity',
      dialogQuestion: 'Did you slip up and smoke a cigarette?',
      dialogMinusDesc: 'Decrease quantity',
      dialogPlusDesc: 'Increase quantity',
      dialogLogBtn: (n) => `Log Slip (${n} pcs)`,
      dialogRestartBtn: 'Restart Entire Journey',
      dialogConfirmTitle: 'Restart Journey?',
      dialogConfirmText: 'Are you sure you want to restart your journey? This will reset the quit timer to now and clear all slip history.',
      dialogConfirmBtn: 'Yes, restart',
      dialogCancelBtn: 'Cancel',
      dialogCloseBtn: 'Close',
      langSectionTitle: 'Language',
      themeSectionTitle: 'Theme',
      themeSystem: (current) => `System (${current})`,
      themeLight: 'Light',
      themeDark: 'Dark',
      remainingLessMin: 'Less than a minute',
      remainingMin: (n) => `${n} min remaining`,
      remainingHours: (n) => `${n} hours remaining`,
      remainingDays: (n) => `${n} days remaining`,
      remainingMonths: (n) => `${n} months remaining`,
      errCigs: 'Enter a positive whole number (e.g. 15).',
      errPrice: 'Enter a valid price greater than 0 (e.g. 150).',
      errDate: 'Select a valid date and time in the past or present.',
      backupTitle: 'Data Backup',
      backupDesc: 'Your data stays solely on this phone. Export a backup file or restore from one here.',
      btnExport: 'Export Backup',
      btnImport: 'Restore Backup',
      backupExported: 'Backup file downloaded.',
      backupImported: 'Data restored successfully.',
      backupError: 'Could not read the backup file.',
      milestones: [
        { name: '20 minutes', durationMs: 20 * MIN_MS, description: 'Blood pressure and heart rate recover to normal.' },
        { name: '8 hours', durationMs: 8 * HOUR_MS, description: 'Oxygen level normalizes, carbon monoxide level halves.' },
        { name: '12 hours', durationMs: 12 * HOUR_MS, description: 'Carbon monoxide level in blood drops to a completely normal level.' },
        { name: '24 hours', durationMs: 24 * HOUR_MS, description: 'Carbon monoxide is eliminated, lungs start cleaning out debris.' },
        { name: '48 hours', durationMs: 48 * HOUR_MS, description: 'Nicotine is fully eliminated, taste & smell improve significantly.' },
        { name: '72 hours', durationMs: 72 * HOUR_MS, description: 'Breathing is easier, bronchial tubes relax, overall energy increases.' },
        { name: '1 week', durationMs: 7 * DAY_MS, description: 'Physical addiction fades; body has overcome the worst withdrawal symptoms.' },
        { name: '10 days', durationMs: 10 * DAY_MS, description: 'Physical cravings are gone; cilia in the airways begin to regenerate.' },
        { name: '2 weeks', durationMs: 14 * DAY_MS, description: 'Circulation improves; gums and teeth begin to heal.' },
        { name: '3 weeks', durationMs: 21 * DAY_MS, description: 'HDL (good) cholesterol levels in blood begin to rise and stabilize.' },
        { name: '1 month', durationMs: 30 * DAY_MS, description: 'Lungs begin rebuilding self-cleaning capacity. Skin looks healthier and clearer.' },
        { name: '2 months', durationMs: 60 * DAY_MS, description: 'Insulin sensitivity improves, lowering type 2 diabetes risk. Bones and muscles grow stronger.' },
        { name: '3 months', durationMs: 90 * DAY_MS, description: 'Lung function increases up to 30%; gums heal and risk of inflammation/bleeding drops.' },
        { name: '6 months', durationMs: 180 * DAY_MS, description: 'Cilia in lungs are regenerated; teeth staining slows and risk of periodontitis drops.' },
        { name: '9 months', durationMs: 270 * DAY_MS, description: 'Lungs work much more efficiently; susceptibility to lung infections drops.' },
        { name: '1 year', durationMs: 365 * DAY_MS, description: 'Risk of coronary heart disease halves compared to a smoker.' },
        { name: '5 years', durationMs: 5 * 365 * DAY_MS, description: 'Stroke risk is reduced to that of a non-smoker.' },
        { name: '10 years', durationMs: 10 * 365 * DAY_MS, description: 'Risk of lung cancer drops to half that of a smoker.' },
        { name: '15 years', durationMs: 15 * 365 * DAY_MS, description: 'Risk of coronary heart disease equals that of a lifetime non-smoker.' }
      ],
      tipsPhase1: [
        'When a craving hits, take 10 deep breaths and drink a glass of cold water. Cravings only last a few minutes.',
        'Get rid of all lighters, ashtrays, and leftover cigarettes around you. Out of sight, out of mind.',
        'Right now, your blood pressure and heart rate are returning to normal. Your first big step is complete!'
      ],
      tipsPhase2: [
        'Your body is clearing nicotine. You may feel restless – try going for a walk, taking a shower, or keeping your hands busy.',
        'Cravings come in waves. Each wave lasts on average only 3 to 5 minutes. Distract your mind for those few minutes.',
        'Carbon monoxide levels in your blood have dropped to zero. Your organs finally have a full oxygen supply!'
      ],
      tipsPhase3: [
        "Physical withdrawal is fading; now you're fighting habits. Change your routine: if you smoked after coffee, try tea instead.",
        'Put the saved money aside. Soon it will buy a great reward for your strong will.',
        'If you feel the urge to smoke, try gum, a mint, or brush your teeth. Fresh breath reduces the desire to smoke.'
      ],
      tipsPhase4: [
        "Your taste and smell have improved significantly. Enjoy foods and aromas you couldn't sense as well before.",
        'Feeling more energy? Your lungs are starting to clear and airways are relaxing. Try a light sport or a long walk.',
        "Avoid smoky environments and people who don't support your journey. Your health comes first."
      ],
      tipsPhase5: [
        "A cough might appear. Don't worry, your lungs are cleaning out old mucus and debris. It's a healthy healing process!",
        'Your skin is getting more oxygen, looking brighter and healthier. Circulation to your gums and teeth is also improving.'
      ],
      tipsPhase6: [
        'Blood circulation throughout your body has improved. Your heart beats calmer and exercising is much easier.',
        "Watch out for the 'just one cigarette' trap. Your brain might try to trick you, but a single puff would put you back at the start.",
        'Staying smoke-free for a month increases your permanent success chance fivefold. You are already a winner over habit.',
        "Don't reach for a cigarette under stress. Try exercising, playing music, or talking to a loved one. The stress will pass."
      ],
      tipsPhase7: [
        'Congratulations! Your body has shed the major risks. You breathe fully, and your life has a new quality.',
        "Still thinking about cigarettes sometimes? That's normal. Just remind yourself how tough the first days were and how far you've come.",
        'Treat yourself to something you really love with the saved money. You deserve it for your incredible persistence!'
      ]
    }
  };

  // --- State ---
  function loadPreferences() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPreferences();
      const parsed = JSON.parse(raw);
      return {
        cigarettesPerDay: Number(parsed.cigarettesPerDay) || 0,
        pricePerPack: Number(parsed.pricePerPack) || 0,
        quitTimestamp: Number(parsed.quitTimestamp) || 0,
        slips: Array.isArray(parsed.slips)
          ? parsed.slips
              .filter((s) => s && Number.isFinite(Number(s.timestamp)) && Number(s.quantity) > 0)
              .map((s) => ({ timestamp: Number(s.timestamp), quantity: Math.trunc(Number(s.quantity)) }))
          : [],
        language: parsed.language === 'en' ? 'en' : 'cs'
      };
    } catch {
      return defaultPreferences();
    }
  }

  function defaultPreferences() {
    return {
      cigarettesPerDay: 0,
      pricePerPack: 0,
      quitTimestamp: 0,
      slips: [],
      language: 'cs'
    };
  }

  function savePreferences() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function getStoredTheme() {
    try {
      const val = localStorage.getItem(COLOR_SCHEME_KEY);
      if (val === 'light') return 'LIGHT';
      if (val === 'dark') return 'DARK';
    } catch {}
    return 'SYSTEM';
  }

  function applyTheme(themeCode) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    try {
      if (themeCode === 'LIGHT') {
        localStorage.setItem(COLOR_SCHEME_KEY, 'light');
        if (meta) meta.content = 'light';
      } else if (themeCode === 'DARK') {
        localStorage.setItem(COLOR_SCHEME_KEY, 'dark');
        if (meta) meta.content = 'dark';
      } else {
        localStorage.removeItem(COLOR_SCHEME_KEY);
        if (meta) meta.content = 'light dark';
      }
    } catch {
      if (meta) {
        meta.content = themeCode === 'LIGHT' ? 'light' : themeCode === 'DARK' ? 'dark' : 'light dark';
      }
    }
    updateThemeButtons();
  }

  let prefs = loadPreferences();
  let currentScreen = 'main'; // 'main' | 'settings'
  let activeTab = 'dashboard'; // 'dashboard' | 'health'
  let slipQuantity = 1;
  const touchedFields = new Set();

  // --- DOM Elements ---
  const $ = (id) => document.getElementById(id);

  const el = {
    headerTitle: $('header-title'),
    btnBack: $('btn-back'),
    btnOpenSettings: $('btn-open-settings'),
    viewWelcome: $('view-welcome'),
    viewDashboard: $('view-dashboard'),
    viewHealth: $('view-health'),
    viewSettings: $('view-settings'),
    bottomNav: $('bottom-nav'),
    tabDashboard: $('tab-dashboard'),
    tabHealth: $('tab-health'),
    tabDashboardLabel: $('tab-dashboard-label'),
    tabHealthLabel: $('tab-health-label'),

    // Welcome
    welcomeText: $('welcome-text'),
    btnWelcomeSettings: $('btn-welcome-settings'),

    // Dashboard
    smokeFreeTitle: $('smoke-free-title'),
    counterDays: $('counter-days'),
    counterHours: $('counter-hours'),
    counterMinSec: $('counter-min-sec'),
    savedLabel: $('saved-label'),
    savedMoney: $('saved-money'),
    unsmokedLabel: $('unsmoked-label'),
    slipsDeductedLabel: $('slips-deducted-label'),
    motivationalTip: $('motivational-tip'),
    btnOpenSlipDialog: $('btn-open-slip-dialog'),
    slipHistoryTitle: $('slip-history-title'),
    noSlipsMsg: $('no-slips-msg'),
    slipHistoryList: $('slip-history-list'),

    // Health
    healthTitle: $('health-title'),
    milestonesList: $('milestones-list'),

    // Settings
    settingsForm: $('settings-form'),
    labelCigsText: $('label-cigs-text'),
    labelPriceText: $('label-price-text'),
    labelDateText: $('label-date-text'),
    inputCigs: $('input-cigs'),
    inputPrice: $('input-price'),
    inputQuitDate: $('input-quit-date'),
    errCigs: $('err-cigs'),
    errPrice: $('err-price'),
    errDate: $('err-date'),
    btnSaveSettings: $('btn-save-settings'),
    langSectionTitle: $('lang-section-title'),
    btnLangCs: $('btn-lang-cs'),
    btnLangEn: $('btn-lang-en'),
    themeSectionTitle: $('theme-section-title'),
    btnThemeSystem: $('btn-theme-system'),
    btnThemeLight: $('btn-theme-light'),
    btnThemeDark: $('btn-theme-dark'),
    backupSectionTitle: $('backup-section-title'),
    backupDesc: $('backup-desc'),
    btnExportData: $('btn-export-data'),
    inputImportFile: $('input-import-file'),
    labelImportData: $('label-import-data'),
    backupStatus: $('backup-status'),

    // Dialogs
    slipDialog: $('slip-dialog'),
    slipDialogTitle: $('slip-dialog-title'),
    slipDialogQuestion: $('slip-dialog-question'),
    btnSlipMinus: $('btn-slip-minus'),
    btnSlipPlus: $('btn-slip-plus'),
    slipQuantityOut: $('slip-quantity'),
    btnConfirmSlip: $('btn-confirm-slip'),
    btnTriggerRestart: $('btn-trigger-restart'),
    btnCloseSlip: $('btn-close-slip'),

    restartDialog: $('restart-dialog'),
    restartDialogTitle: $('restart-dialog-title'),
    restartDialogText: $('restart-dialog-text'),
    btnCancelRestart: $('btn-cancel-restart'),
    btnConfirmRestart: $('btn-confirm-restart')
  };

  function strings() {
    return STRINGS[prefs.language] || STRINGS.cs;
  }

  function isJourneyConfigured(now = Date.now()) {
    return (
      prefs.quitTimestamp > 0 &&
      now - prefs.quitTimestamp >= 0 &&
      prefs.cigarettesPerDay > 0 &&
      prefs.pricePerPack > 0
    );
  }

  function getMotivationalTip(days, s) {
    const list =
      days < 1 ? s.tipsPhase1 :
      days < 3 ? s.tipsPhase2 :
      days < 7 ? s.tipsPhase3 :
      days < 14 ? s.tipsPhase4 :
      days < 30 ? s.tipsPhase5 :
      days < 90 ? s.tipsPhase6 :
      s.tipsPhase7;
    if (!list || list.length === 0) return '';
    const idx = Math.max(0, Math.min(list.length - 1, days % list.length));
    return list[idx];
  }

  function toLocalDateTimeInputValue(timestamp) {
    const d = new Date(timestamp);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatMoney(amount) {
    const locale = prefs.language === 'en' ? 'en-US' : 'cs-CZ';
    const num = new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
    return `${num} Kč`;
  }

  function formatSlipDate(timestamp) {
    const d = new Date(timestamp);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  // --- Rendering ---
  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

  function updateThemeButtons() {
    const s = strings();
    const theme = getStoredTheme();
    const sysCurrent = darkMedia.matches ? s.themeDark.toLowerCase() : s.themeLight.toLowerCase();
    el.btnThemeSystem.textContent = s.themeSystem(sysCurrent);
    el.btnThemeLight.textContent = s.themeLight;
    el.btnThemeDark.textContent = s.themeDark;

    el.btnThemeSystem.setAttribute('aria-pressed', String(theme === 'SYSTEM'));
    el.btnThemeLight.setAttribute('aria-pressed', String(theme === 'LIGHT'));
    el.btnThemeDark.setAttribute('aria-pressed', String(theme === 'DARK'));
  }

  function applyStaticStrings() {
    const s = strings();
    document.documentElement.lang = prefs.language;

    el.btnBack.setAttribute('aria-label', s.backDesc);
    el.btnOpenSettings.setAttribute('aria-label', s.settingsDesc);
    el.bottomNav.setAttribute('aria-label', s.navAria);
    el.tabDashboardLabel.textContent = s.tabDashboard;
    el.tabHealthLabel.textContent = s.tabHealth;

    el.welcomeText.textContent = s.welcomeText;
    el.btnWelcomeSettings.textContent = s.btnGoToSettings;

    el.smokeFreeTitle.textContent = s.smokeFreeTitle;
    el.savedLabel.textContent = s.savedLabel;
    el.btnOpenSlipDialog.textContent = s.logSlipBtn;
    el.slipHistoryTitle.textContent = s.slipHistoryTitle;
    el.noSlipsMsg.textContent = s.noSlipsMessage;

    el.healthTitle.textContent = s.healthMilestonesTitle;

    el.labelCigsText.textContent = s.inputCigsLabel;
    el.labelPriceText.textContent = s.inputPriceLabel;
    el.labelDateText.textContent = s.dateButtonLabel;
    el.btnSaveSettings.textContent = isJourneyConfigured() ? s.btnSaveChanges : s.btnSaveAndStart;

    el.langSectionTitle.textContent = s.langSectionTitle;
    el.btnLangCs.setAttribute('aria-pressed', String(prefs.language === 'cs'));
    el.btnLangEn.setAttribute('aria-pressed', String(prefs.language === 'en'));

    el.themeSectionTitle.textContent = s.themeSectionTitle;
    updateThemeButtons();

    el.backupSectionTitle.textContent = s.backupTitle;
    el.backupDesc.textContent = s.backupDesc;
    el.btnExportData.textContent = s.btnExport;
    el.labelImportData.textContent = s.btnImport;

    el.slipDialogTitle.textContent = s.dialogTitle;
    el.slipDialogQuestion.textContent = s.dialogQuestion;
    el.btnSlipMinus.setAttribute('aria-label', s.dialogMinusDesc);
    el.btnSlipPlus.setAttribute('aria-label', s.dialogPlusDesc);
    el.btnConfirmSlip.textContent = s.dialogLogBtn(slipQuantity);
    el.btnTriggerRestart.textContent = s.dialogRestartBtn;
    el.btnCloseSlip.textContent = s.dialogCloseBtn;

    el.restartDialogTitle.textContent = s.dialogConfirmTitle;
    el.restartDialogText.textContent = s.dialogConfirmText;
    el.btnCancelRestart.textContent = s.dialogCancelBtn;
    el.btnConfirmRestart.textContent = s.dialogConfirmBtn;

    buildMilestoneCards();
    renderSlipHistory();
  }

  let milestoneDomRefs = [];

  function buildMilestoneCards() {
    const s = strings();
    el.milestonesList.replaceChildren();
    milestoneDomRefs = s.milestones.map((m) => {
      const card = document.createElement('article');
      card.className = 'milestone-card';

      const header = document.createElement('div');
      header.className = 'milestone-header';

      const title = document.createElement('h3');
      title.className = 'milestone-name';
      title.textContent = m.name;

      const chip = document.createElement('span');
      chip.className = 'milestone-chip';

      header.append(title, chip);

      const desc = document.createElement('p');
      desc.className = 'milestone-desc';
      desc.textContent = m.description;

      const track = document.createElement('div');
      track.className = 'progress-track';
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      track.append(fill);

      const footer = document.createElement('div');
      footer.className = 'milestone-footer';
      const pct = document.createElement('span');
      pct.className = 'milestone-pct';
      const rem = document.createElement('span');
      footer.append(pct, rem);

      card.append(header, desc, track, footer);
      el.milestonesList.append(card);

      return { durationMs: m.durationMs, card, chip, fill, pct, rem };
    });
  }

  function renderSlipHistory() {
    const s = strings();
    if (!prefs.slips.length) {
      el.noSlipsMsg.hidden = false;
      el.slipHistoryList.hidden = true;
      el.slipHistoryList.replaceChildren();
      return;
    }

    el.noSlipsMsg.hidden = true;
    el.slipHistoryList.hidden = false;
    el.slipHistoryList.replaceChildren();

    const reversed = [...prefs.slips].reverse();
    for (const slip of reversed) {
      const li = document.createElement('li');
      li.className = 'slip-item';

      const dateSpan = document.createElement('span');
      dateSpan.textContent = formatSlipDate(slip.timestamp);

      const qtySpan = document.createElement('span');
      qtySpan.className = 'slip-qty';
      qtySpan.textContent = `${slip.quantity} ${s.cigUnits}`;

      li.append(dateSpan, qtySpan);
      el.slipHistoryList.append(li);
    }
  }

  function updateVisibility() {
    const s = strings();
    const now = Date.now();
    const configured = isJourneyConfigured(now);

    if (currentScreen === 'settings') {
      el.headerTitle.textContent = s.settingsTitle;
      el.btnBack.hidden = false;
      el.btnOpenSettings.hidden = true;
      el.viewSettings.hidden = false;
      el.viewWelcome.hidden = true;
      el.viewDashboard.hidden = true;
      el.viewHealth.hidden = true;
      el.bottomNav.hidden = true;
      el.btnSaveSettings.textContent = configured ? s.btnSaveChanges : s.btnSaveAndStart;
      return;
    }

    el.headerTitle.textContent = s.appTitle;
    el.btnBack.hidden = true;
    el.btnOpenSettings.hidden = false;
    el.viewSettings.hidden = true;

    if (!configured) {
      el.viewWelcome.hidden = false;
      el.viewDashboard.hidden = true;
      el.viewHealth.hidden = true;
      el.bottomNav.hidden = true;
      return;
    }

    el.viewWelcome.hidden = true;
    el.bottomNav.hidden = false;
    const isDash = activeTab === 'dashboard';
    el.viewDashboard.hidden = !isDash;
    el.viewHealth.hidden = isDash;

    if (isDash) {
      el.tabDashboard.setAttribute('aria-current', 'page');
      el.tabHealth.removeAttribute('aria-current');
    } else {
      el.tabHealth.setAttribute('aria-current', 'page');
      el.tabDashboard.removeAttribute('aria-current');
    }
  }

  function renderTick() {
    const now = Date.now();
    const configured = isJourneyConfigured(now);
    if (currentScreen === 'main') {
      const welcomeVisible = !el.viewWelcome.hidden;
      if (configured && welcomeVisible) {
        updateVisibility();
      } else if (!configured && !welcomeVisible) {
        updateVisibility();
      }
    }

    if (!configured) return;

    const s = strings();
    const elapsedMs = now - prefs.quitTimestamp;

    const days = Math.floor(elapsedMs / DAY_MS);
    const hours = Math.floor(elapsedMs / HOUR_MS) % 24;
    const minutes = Math.floor(elapsedMs / MIN_MS) % 60;
    const seconds = Math.floor(elapsedMs / 1000) % 60;

    const daysFraction = elapsedMs / DAY_MS;
    const baseSavedCigarettes = daysFraction * prefs.cigarettesPerDay;
    const totalSlipped = prefs.slips.reduce((sum, item) => sum + item.quantity, 0);
    const unsmokedCigarettes = Math.trunc(Math.max(0, baseSavedCigarettes - totalSlipped));

    const baseSavedMoney = (daysFraction * prefs.cigarettesPerDay / 20) * prefs.pricePerPack;
    const slipCost = totalSlipped * (prefs.pricePerPack / 20);
    const savedMoney = Math.max(0, baseSavedMoney - slipCost);

    el.counterDays.textContent = `${days} ${s.daysLabel}`;
    el.counterHours.textContent = `${hours} ${s.hoursLabel}`;
    el.counterMinSec.textContent = s.timeFormat(minutes, seconds);
    el.savedMoney.textContent = formatMoney(savedMoney);
    el.unsmokedLabel.textContent = s.unsmokedLabel(unsmokedCigarettes);

    if (totalSlipped > 0) {
      el.slipsDeductedLabel.hidden = false;
      el.slipsDeductedLabel.textContent = s.slipsDeductedLabel(totalSlipped);
    } else {
      el.slipsDeductedLabel.hidden = true;
    }

    el.motivationalTip.textContent = getMotivationalTip(days, s);

    if (!el.viewHealth.hidden) {
      renderMilestonesProgress(elapsedMs, s);
    }
  }

  function renderMilestonesProgress(elapsedMs, s) {
    for (const ref of milestoneDomRefs) {
      const progress = Math.min(1, Math.max(0, elapsedMs / ref.durationMs));
      const completed = progress >= 1;
      const pctInt = Math.trunc(progress * 100);

      ref.card.classList.toggle('is-completed', completed);
      ref.chip.textContent = completed ? s.statusCompleted : s.statusInProgress;
      ref.fill.style.width = `${(progress * 100).toFixed(1)}%`;
      ref.pct.textContent = `${pctInt}%`;

      if (completed) {
        ref.rem.textContent = '';
      } else {
        const remainingMs = ref.durationMs - elapsedMs;
        if (remainingMs < MIN_MS) {
          ref.rem.textContent = s.remainingLessMin;
        } else if (remainingMs < HOUR_MS) {
          ref.rem.textContent = s.remainingMin(Math.floor(remainingMs / MIN_MS));
        } else if (remainingMs < DAY_MS) {
          ref.rem.textContent = s.remainingHours(Math.floor(remainingMs / HOUR_MS));
        } else if (remainingMs < 30 * DAY_MS) {
          ref.rem.textContent = s.remainingDays(Math.floor(remainingMs / DAY_MS));
        } else {
          ref.rem.textContent = s.remainingMonths(Math.floor(remainingMs / (30 * DAY_MS)));
        }
      }
    }
  }

  // --- Navigation & Settings Form ---
  function openSettings() {
    currentScreen = 'settings';
    el.backupStatus.textContent = '';
    el.backupStatus.classList.remove('is-error');
    touchedFields.clear();
    clearFieldError(el.inputCigs, el.errCigs);
    clearFieldError(el.inputPrice, el.errPrice);
    clearFieldError(el.inputQuitDate, el.errDate);

    el.inputCigs.value = prefs.cigarettesPerDay > 0 ? String(prefs.cigarettesPerDay) : '';
    el.inputPrice.value = prefs.pricePerPack > 0 ? String(prefs.pricePerPack) : '';
    const ts = prefs.quitTimestamp > 0 ? prefs.quitTimestamp : Date.now();
    el.inputQuitDate.value = toLocalDateTimeInputValue(ts);
    el.inputQuitDate.max = toLocalDateTimeInputValue(Date.now());

    updateVisibility();
    window.scrollTo(0, 0);
  }

  function closeSettings() {
    currentScreen = 'main';
    updateVisibility();
    renderTick();
    window.scrollTo(0, 0);
  }

  function setFieldError(input, errNode, message) {
    input.setCustomValidity(message);
    input.setAttribute('aria-invalid', 'true');
    errNode.textContent = message;
  }

  function clearFieldError(input, errNode) {
    input.setCustomValidity('');
    input.removeAttribute('aria-invalid');
    errNode.textContent = '';
  }

  function validateField(input) {
    const s = strings();
    if (input === el.inputCigs) {
      const val = input.value.trim();
      const num = Number(val);
      if (!/^\d+$/.test(val) || num <= 0) {
        setFieldError(input, el.errCigs, s.errCigs);
        return false;
      }
      clearFieldError(input, el.errCigs);
      return true;
    }

    if (input === el.inputPrice) {
      const normalized = input.value.trim().replace(',', '.');
      const num = Number(normalized);
      if (!normalized || !Number.isFinite(num) || num <= 0) {
        setFieldError(input, el.errPrice, s.errPrice);
        return false;
      }
      clearFieldError(input, el.errPrice);
      return true;
    }

    if (input === el.inputQuitDate) {
      const raw = input.value;
      const ts = raw ? new Date(raw).getTime() : NaN;
      if (!Number.isFinite(ts) || ts > Date.now() + MIN_MS) {
        setFieldError(input, el.errDate, s.errDate);
        return false;
      }
      clearFieldError(input, el.errDate);
      return true;
    }

    return true;
  }

  for (const [input, errNode] of [
    [el.inputCigs, el.errCigs],
    [el.inputPrice, el.errPrice],
    [el.inputQuitDate, el.errDate]
  ]) {
    input.addEventListener('input', () => {
      touchedFields.add(input);
      clearFieldError(input, errNode);
    });
    input.addEventListener('blur', () => {
      if (touchedFields.has(input)) {
        validateField(input);
      }
    });
  }

  el.settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [el.inputCigs, el.inputPrice, el.inputQuitDate];
    let firstInvalid = null;
    for (const field of fields) {
      if (!validateField(field) && !firstInvalid) {
        firstInvalid = field;
      }
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    prefs.cigarettesPerDay = Math.trunc(Number(el.inputCigs.value.trim()));
    prefs.pricePerPack = Number(el.inputPrice.value.trim().replace(',', '.'));
    prefs.quitTimestamp = Math.min(Date.now(), new Date(el.inputQuitDate.value).getTime());
    savePreferences();
    closeSettings();
  });

  // --- Event Listeners ---
  el.btnOpenSettings.addEventListener('click', openSettings);
  el.btnWelcomeSettings.addEventListener('click', openSettings);
  el.btnBack.addEventListener('click', closeSettings);

  el.tabDashboard.addEventListener('click', () => {
    activeTab = 'dashboard';
    updateVisibility();
    renderTick();
  });

  el.tabHealth.addEventListener('click', () => {
    activeTab = 'health';
    updateVisibility();
    renderTick();
  });

  el.btnLangCs.addEventListener('click', () => {
    prefs.language = 'cs';
    savePreferences();
    applyStaticStrings();
    renderTick();
  });

  el.btnLangEn.addEventListener('click', () => {
    prefs.language = 'en';
    savePreferences();
    applyStaticStrings();
    renderTick();
  });

  el.btnThemeSystem.addEventListener('click', () => applyTheme('SYSTEM'));
  el.btnThemeLight.addEventListener('click', () => applyTheme('LIGHT'));
  el.btnThemeDark.addEventListener('click', () => applyTheme('DARK'));

  darkMedia.addEventListener('change', updateThemeButtons);
  window.addEventListener('storage', (e) => {
    if (e.key === COLOR_SCHEME_KEY) {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.content = e.newValue ?? 'light dark';
      updateThemeButtons();
    } else if (e.key === STORAGE_KEY) {
      prefs = loadPreferences();
      applyStaticStrings();
      updateVisibility();
      renderTick();
    }
  });

  // --- Backup Export & Import ---
  el.btnExportData.addEventListener('click', () => {
    const s = strings();
    const payload = {
      ...prefs,
      theme: getStoredTheme(),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `respiro-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    el.backupStatus.classList.remove('is-error');
    el.backupStatus.textContent = s.backupExported;
  });

  el.inputImportFile.addEventListener('change', async () => {
    const file = el.inputImportFile.files && el.inputImportFile.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (typeof parsed !== 'object' || parsed === null) throw new Error('Invalid');

      prefs = {
        cigarettesPerDay: Number(parsed.cigarettesPerDay) || 0,
        pricePerPack: Number(parsed.pricePerPack) || 0,
        quitTimestamp: Number(parsed.quitTimestamp) || 0,
        slips: Array.isArray(parsed.slips)
          ? parsed.slips
              .filter((item) => item && Number.isFinite(Number(item.timestamp)) && Number(item.quantity) > 0)
              .map((item) => ({ timestamp: Number(item.timestamp), quantity: Math.trunc(Number(item.quantity)) }))
          : [],
        language: parsed.language === 'en' ? 'en' : 'cs'
      };
      savePreferences();

      if (parsed.theme === 'LIGHT' || parsed.theme === 'DARK' || parsed.theme === 'SYSTEM') {
        applyTheme(parsed.theme);
      }

      applyStaticStrings();
      el.inputCigs.value = prefs.cigarettesPerDay > 0 ? String(prefs.cigarettesPerDay) : '';
      el.inputPrice.value = prefs.pricePerPack > 0 ? String(prefs.pricePerPack) : '';
      if (prefs.quitTimestamp > 0) {
        el.inputQuitDate.value = toLocalDateTimeInputValue(prefs.quitTimestamp);
      }

      const s = strings();
      el.backupStatus.classList.remove('is-error');
      el.backupStatus.textContent = s.backupImported;
      renderTick();
    } catch {
      const s = strings();
      el.backupStatus.classList.add('is-error');
      el.backupStatus.textContent = s.backupError;
    } finally {
      el.inputImportFile.value = '';
    }
  });

  // --- Slip & Restart Dialogs ---
  function updateSlipStepperUI() {
    const s = strings();
    el.slipQuantityOut.value = String(slipQuantity);
    el.slipQuantityOut.textContent = String(slipQuantity);
    el.btnConfirmSlip.textContent = s.dialogLogBtn(slipQuantity);
  }

  el.btnOpenSlipDialog.addEventListener('click', () => {
    slipQuantity = 1;
    updateSlipStepperUI();
    el.slipDialog.showModal();
  });

  el.btnSlipMinus.addEventListener('click', () => {
    if (slipQuantity > 1) {
      slipQuantity -= 1;
      updateSlipStepperUI();
    }
  });

  el.btnSlipPlus.addEventListener('click', () => {
    slipQuantity += 1;
    updateSlipStepperUI();
  });

  el.slipDialog.addEventListener('close', () => {
    const action = el.slipDialog.returnValue;
    el.slipDialog.returnValue = '';
    if (action === 'log') {
      prefs.slips.push({ timestamp: Date.now(), quantity: slipQuantity });
      savePreferences();
      renderSlipHistory();
      renderTick();
    }
  });

  el.btnTriggerRestart.addEventListener('click', () => {
    el.slipDialog.returnValue = '';
    el.slipDialog.close();
    el.restartDialog.showModal();
  });

  el.restartDialog.addEventListener('close', () => {
    const action = el.restartDialog.returnValue;
    el.restartDialog.returnValue = '';
    if (action === 'restart') {
      prefs.quitTimestamp = Date.now();
      prefs.slips = [];
      savePreferences();
      renderSlipHistory();
      renderTick();
    }
  });

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (event) => {
        pressedOutside = event.target === dialog && isOutside(event, dialog);
      });
      dialog.addEventListener('pointerup', (event) => {
        if (pressedOutside && event.target === dialog && isOutside(event, dialog)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    }
  }

  // --- Init & Offline Service Worker ---
  applyStaticStrings();
  updateVisibility();
  renderTick();
  setInterval(renderTick, 1000);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();

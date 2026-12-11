export interface UiLabels {
  nav: {
    philosophy: string;
    comparison: string;
    projects: string;
    partnership: string;
    manifesto: string;
    contacts: string;
  };
  hero: {
    exploreCta: string;
    portalCta: string;
    videoCta: string;
    totalScienceVideoCta: string;
    presentationCta: string;
    quickStats: Array<{ value: string; label: string; note: string }>;
  };
  comparison: {
    filterAll: string;
    filterChem: string;
    filterDigital: string;
    filterEco: string;
    filterUniversal: string;
    searchPlaceholder: string;
    noResults: string;
    viewProfile: string;
    diagramTitle: string;
    diagramSubtitle: string;
  };
  infographic: {
    title: string;
    subtitle: string;
    zoomLabel: string;
    closeLabel: string;
    caption: string;
    guideToggle: string;
    guideItems: Array<{ label: string; text: string }>;
    jumpLabel: string;
  };
  projects: {
    openPortal: string;
    architectureTitle: string;
    coreHighlight: string;
  };
  partnership: {
    stagePrefix: string;
    emailAction: string;
    editOnGithub: string;
  };
  mobileMenuLabel: string;
}

const UI_DICTIONARY: Record<string, UiLabels> = {
  ua: {
    nav: {
      philosophy: 'Філософія RBE',
      comparison: 'Порівняння',
      projects: '4 Проєкти',
      partnership: 'Партнерство',
      manifesto: 'Маніфест',
      contacts: 'Контакти',
    },
    hero: {
      exploreCta: 'Оглянути проєкти',
      portalCta: 'Портал екосистеми',
      videoCta: 'Відео Active4th',
      totalScienceVideoCta: 'Відео Total Science',
      presentationCta: 'Презентація (PDF · EN, 15 слайдів)',
      quickStats: [
        { value: '4', label: 'Проєкти екосистеми', note: 'WTiM · VP · EcoSolver · SuperMAN' },
        { value: '60 / 120', label: 'Кредити ECTS', note: 'Ядро KA220-HED / подвійний диплом' },
        { value: '€400k', label: 'Грантовий обсяг', note: '36 місяців · Virtual Productions та EcoSolver' },
        { value: '20+', label: 'Мов дистрибуції', note: 'Автоматичний AI-дубляж на YouTube' },
      ],
    },
    comparison: {
      filterAll: 'Усі проєкти',
      filterChem: 'Вода та хімія',
      filterDigital: 'Цифрові двійники й ШІ',
      filterEco: 'Екологія та енергетика',
      filterUniversal: 'Універсальний RBE',
      searchPlaceholder: 'Пошук за назвою, технологією або програмою…',
      noResults: 'За вашим запитом проєктів не знайдено.',
      viewProfile: 'Детальніше',
      diagramTitle: 'Синергія архітектури Active4th',
      diagramSubtitle: 'Оглядова інфографіка екосистеми',
    },
    infographic: {
      title: 'Візуальна архітектура Active4th (EN)',
      subtitle: 'Натисніть на схему, щоб збільшити та розглянути деталі',
      zoomLabel: 'Збільшити схему',
      closeLabel: 'Закрити перегляд',
      caption: 'Оглядова інфографіка екосистеми англійською мовою: педагогічне ядро RBE, агентний ШІ, 3 етапи впровадження та 4 флагманські проєкти.',
      guideToggle: 'Короткий текстовий гід схемою українською',
      guideItems: [
        { label: 'Ліворуч · Педагогіка та ШІ', text: 'Безперервний дослідницький трек RBE (Школа → Університет → Дослідження → PhD), методологія SDD (створення симуляторів без програмістів) та багатомовний стек ШІ (20+ мов).' },
        { label: 'Знизу · Дорожня карта', text: 'Етап 1 (Аудит та прототипування) → Етап 2 (Мережа Total Science та монографії) → Етап 3 (Подвійні дипломи, підручники нового покоління та працевлаштування в індустрії).' },
        { label: 'Праворуч · 4 проєкти', text: 'WTiM (водопідготовка), Virtual Productions (VP — цифрові двійники, SCADA та кібербезпека), EcoSolver (міська екологія й енергетика) та SuperMAN (універсальний RBE-конвеєр для 8 галузей).' },
      ],
      jumpLabel: 'Швидкий перехід до профілю:',
    },
    projects: {
      openPortal: 'Відкрити портал проєкту',
      architectureTitle: 'Інтерактивна архітектура блоків',
      coreHighlight: 'Ключові модулі та компоненти',
    },
    partnership: {
      stagePrefix: 'Етап',
      emailAction: 'Написати координатору',
      editOnGithub: 'Редагувати контент на GitHub',
    },
    mobileMenuLabel: 'Навігація',
  },
  en: {
    nav: {
      philosophy: 'RBE Philosophy',
      comparison: 'Comparison',
      projects: '4 Projects',
      partnership: 'Partnership',
      manifesto: 'Manifesto',
      contacts: 'Contacts',
    },
    hero: {
      exploreCta: 'Explore Projects',
      portalCta: 'Ecosystem Portal',
      videoCta: 'Active4th Video',
      totalScienceVideoCta: 'Total Science Video',
      presentationCta: 'Presentation Deck (PDF, 15 slides)',
      quickStats: [
        { value: '4', label: 'Ecosystem Projects', note: 'WTiM · VP · EcoSolver · SuperMAN' },
        { value: '60 / 120', label: 'ECTS Architecture', note: 'KA220-HED core / double degree' },
        { value: '€400k', label: 'Grant Scope', note: '36 months · Virtual Productions & EcoSolver' },
        { value: '20+', label: 'Languages', note: 'Automatic YouTube AI dubbing' },
      ],
    },
    comparison: {
      filterAll: 'All Projects',
      filterChem: 'Water & Chemistry',
      filterDigital: 'Digital Twins & AI',
      filterEco: 'Urban Ecology & Energy',
      filterUniversal: 'Universal RBE',
      searchPlaceholder: 'Filter by title, technology, or grant programme…',
      noResults: 'No projects match your current filter.',
      viewProfile: 'Read profile',
      diagramTitle: 'Active4th Ecosystem Architecture & Synergy',
      diagramSubtitle: 'Visual framework overview',
    },
    infographic: {
      title: 'Active4th Visual Framework',
      subtitle: 'Click the diagram to open full-screen zoom view',
      zoomLabel: 'Expand diagram',
      closeLabel: 'Close view',
      caption: 'Overview infographic uniting Research-Based Education (School to PhD), Specification-Driven Development, the 3-stage roadmap, and the four cooperation projects.',
      guideToggle: 'Text summary of diagram blocks',
      guideItems: [
        { label: 'Left · Pedagogy & AI', text: 'Research-Based Education Core (School → University → Research → PhD), Specification-Driven Development for non-programmers, and the 20+ language AI delivery stack.' },
        { label: 'Bottom · Roadmap', text: 'Stage 1 (Audit & Prototyping) → Stage 2 (Total Science Network & Monographs) → Stage 3 (Double Degrees, Next-Gen Textbooks & Industry Hiring).' },
        { label: 'Right · 4 Flagship Projects', text: 'WTiM (Water Treatment), Virtual Productions (VP — digital twins & SCADA), EcoSolver (Urban Ecology & Energy), and SuperMAN (Universal RBE Pipeline for 8 sectors).' },
      ],
      jumpLabel: 'Jump to project profile:',
    },
    projects: {
      openPortal: 'Open project portal',
      architectureTitle: 'Interactive 5-Block Explorer',
      coreHighlight: 'Key modules & components',
    },
    partnership: {
      stagePrefix: 'Stage',
      emailAction: 'Email the Coordinator',
      editOnGithub: 'Edit content on GitHub',
    },
    mobileMenuLabel: 'Menu',
  },
  pl: {
    nav: {
      philosophy: 'Filozofia RBE',
      comparison: 'Porównanie',
      projects: '4 Projekty',
      partnership: 'Partnerstwo',
      manifesto: 'Manifest',
      contacts: 'Kontakty',
    },
    hero: {
      exploreCta: 'Zobacz projekty',
      portalCta: 'Portal ekosystemu',
      videoCta: 'Wideo Active4th',
      totalScienceVideoCta: 'Wideo Total Science',
      presentationCta: 'Prezentacja (PDF · EN, 15 slajdów)',
      quickStats: [
        { value: '4', label: 'Projekty ekosystemu', note: 'WTiM · VP · EcoSolver · SuperMAN' },
        { value: '60 / 120', label: 'Punkty ECTS', note: 'Rdzeń KA220-HED / podwójny dyplom' },
        { value: '€400k', label: 'Budżet grantowy', note: '36 miesięcy · Virtual Productions i EcoSolver' },
        { value: '20+', label: 'Języków', note: 'Automatyczny dubbing AI na YouTube' },
      ],
    },
    comparison: {
      filterAll: 'Wszystkie projekty',
      filterChem: 'Woda i chemia',
      filterDigital: 'Cyfrowe bliźniaki i AI',
      filterEco: 'Ekologia i energetyka',
      filterUniversal: 'Uniwersalny RBE',
      searchPlaceholder: 'Szukaj według nazwy, technologii lub programu…',
      noResults: 'Brak projektów pasujących do wybranego filtra.',
      viewProfile: 'Szczegóły',
      diagramTitle: 'Architektura synergii ekosystemu Active4th',
      diagramSubtitle: 'Przeglądowa infografika ekosystemu',
    },
    infographic: {
      title: 'Wizualna architektura Active4th (EN)',
      subtitle: 'Kliknij schemat, aby powiększyć i zobaczyć szczegóły',
      zoomLabel: 'Powiększ schemat',
      closeLabel: 'Zamknij podgląd',
      caption: 'Infografika w języku angielskim łącząca rdzeń pedagogiczny RBE, rozwój SDD, trzyetapową mapę drogową oraz cztery flagowe projekty współpracy.',
      guideToggle: 'Krótki przewodnik tekstowy po schemacie po polsku',
      guideItems: [
        { label: 'Po lewej · Pedagogika i AI', text: 'Ciągła ścieżka badawcza RBE (Szkoła → Uczelnia → Badania → PhD), metodyka SDD dla nieprogramistów oraz wielojęzyczny stos AI (20+ języków).' },
        { label: 'Na dole · Mapa drogowa', text: 'Etap 1 (Audyt i prototypowanie) → Etap 2 (Sieć Total Science i monografie) → Etap 3 (Podwójne dyplomy, podręczniki nowej generacji i partnerstwo z przemysłem).' },
        { label: 'Po prawej · 4 projekty', text: 'WTiM (uzdatnianie wody), Virtual Productions (VP — cyfrowe bliźniaki, SCADA i cyberbezpieczeństwo), EcoSolver (ekologia miejska i energetyka) oraz SuperMAN (uniwersalny potok dla 8 branż).' },
      ],
      jumpLabel: 'Przejdź do profilu projektu:',
    },
    projects: {
      openPortal: 'Otwórz portal projektu',
      architectureTitle: 'Interaktywna architektura blokowa',
      coreHighlight: 'Kluczowe moduły i komponenty',
    },
    partnership: {
      stagePrefix: 'Etap',
      emailAction: 'Napisz do koordynatora',
      editOnGithub: 'Edytuj treść na GitHubie',
    },
    mobileMenuLabel: 'Menu',
  },
  eo: {
    nav: {
      philosophy: 'Filozofio RBE',
      comparison: 'Komparo',
      projects: '4 Projektoj',
      partnership: 'Partnereco',
      manifesto: 'Manifesto',
      contacts: 'Kontaktoj',
    },
    hero: {
      exploreCta: 'Esplori projektojn',
      portalCta: 'Portalo de ekosistemo',
      videoCta: 'Video Active4th',
      totalScienceVideoCta: 'Video Total Science',
      presentationCta: 'Prezento (PDF · EN, 15 lumbildoj)',
      quickStats: [
        { value: '4', label: 'Projektoj', note: 'WTiM · VP · EcoSolver · SuperMAN' },
        { value: '60 / 120', label: 'ECTS-kreditoj', note: 'Kerno KA220-HED / duobla diplomo' },
        { value: '€400k', label: 'Subvencia buĝeto', note: '36 monatoj · Virtual Productions kaj EcoSolver' },
        { value: '20+', label: 'Lingvoj', note: 'Aŭtomata AI-dublado ĉe YouTube' },
      ],
    },
    comparison: {
      filterAll: 'Ĉiuj projektoj',
      filterChem: 'Akvo kaj kemio',
      filterDigital: 'Ciferecaj ĝemeloj kaj AI',
      filterEco: 'Ekologio kaj energetiko',
      filterUniversal: 'Universala RBE',
      searchPlaceholder: 'Serĉi laŭ titolo, teknologio aŭ programo…',
      noResults: 'Neniu projekto kongruas kun via filtrilo.',
      viewProfile: 'Al profilo',
      diagramTitle: 'Arkitekturo de sinergio Active4th',
      diagramSubtitle: 'Superrigarda infografiko de la ekosistemo',
    },
    infographic: {
      title: 'Vida arkitekturo de Active4th (EN)',
      subtitle: 'Alklaku la skemon por pligrandigi kaj vidi detalojn',
      zoomLabel: 'Pligrandigi skemon',
      closeLabel: 'Fermi rigardon',
      caption: 'Superrigarda infografiko en la angla lingvo: pedagogia kerno RBE, SDD-disvolvo, trifaza vojmapo kaj la kvar kunlaboraj projektoj.',
      guideToggle: 'Mallonga teksta gvidilo pri la skemo en Esperanto',
      guideItems: [
        { label: 'Maldekstre · Pedagogio kaj AI', text: 'Daŭra esplorvojo RBE (Lernejo → Universitato → Esploro → PhD), metodologio SDD por neprogramistoj kaj plurlingva AI-stako (20+ lingvoj).' },
        { label: 'Sube · Vojmapo', text: 'Etapo 1 (Aŭdito kaj prototipado) → Etapo 2 (Reto Total Science kaj monografioj) → Etapo 3 (Duoblaj diplomoj, lernolibroj de nova generacio kaj industrio).' },
        { label: 'Dekstre · 4 projektoj', text: 'WTiM (akvopreparado), Virtual Productions (VP — ciferecaj ĝemeloj, SCADA kaj kibersekureco), EcoSolver (urba ekologio kaj energetiko) kaj SuperMAN (universala RBE por 8 branĉoj).' },
      ],
      jumpLabel: 'Salti al projekta profilo:',
    },
    projects: {
      openPortal: 'Malfermi projektan portalon',
      architectureTitle: 'Interaga bloka arkitekturo',
      coreHighlight: 'Ŝlosilaj moduloj kaj komponantoj',
    },
    partnership: {
      stagePrefix: 'Etapo',
      emailAction: 'Skribi al la koordinatoro',
      editOnGithub: 'Redakti enhavon ĉe GitHub',
    },
    mobileMenuLabel: 'Menuo',
  },
};

export function getUiLabels(code: string, customOverride?: Partial<UiLabels>): UiLabels {
  const normalized = code.toLowerCase() === 'uk' ? 'ua' : code.toLowerCase();
  const base = UI_DICTIONARY[normalized] || UI_DICTIONARY.en;
  if (!customOverride) return base;
  return {
    ...base,
    ...customOverride,
    nav: { ...base.nav, ...(customOverride.nav || {}) },
    hero: { ...base.hero, ...(customOverride.hero || {}) },
    comparison: { ...base.comparison, ...(customOverride.comparison || {}) },
    projects: { ...base.projects, ...(customOverride.projects || {}) },
    partnership: { ...base.partnership, ...(customOverride.partnership || {}) },
  };
}

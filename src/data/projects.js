// Projelerin tek kaynağı: ana sayfa kartları, uzmanlık sayfaları, proje detayı
// navigasyonu, SEO kayıtları ve sitemap buradan beslenir. Uzun detay metinleri
// ayrı dosyada (caseStudies.js) durur; böylece yalnızca o sayfanın chunk'ına girer.
//
// Çift dilli alanlar { tr, en } nesnesidir; `pick(value, isTurkish)` ile okunur.

export const pick = (value, isTurkish) => {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'tr' in value) {
    return isTurkish ? value.tr : value.en;
  }
  return value;
};

export const CATEGORY_LABELS = {
  Tool: { tr: 'Terminal', en: 'Terminal' },
  Web: { tr: 'Web', en: 'Web' },
  Android: { tr: 'Android', en: 'Android' },
  Security: { tr: 'Güvenlik', en: 'Security' },
};

const LIVE = { tr: 'Canlı', en: 'Live' };

export const PROJECTS = [
  {
    id: 'noble',
    title: 'NOBLE',
    category: 'Tool',
    status: { tr: 'Yeni', en: 'New' },
    // Sürüm numarası GitHub'daki son release'ten okunur; elle yazılmaz.
    releaseRepo: 'noble',
    featured: true,
    liveUrl: 'https://noble.mertsoylu.dev',
    githubUrl: 'https://github.com/MertSoylu/noble',
    // Görsel pencere çerçevesini zaten içeriyor; tarayıcı çerçevesine sarılmaz.
    preview: {
      kind: 'window',
      src: '/previews/noble-live.webp',
      srcSet: '/previews/noble-live-720.webp 720w, /previews/noble-live.webp 1200w',
    },
    summary: {
      tr: 'Rust ile yazılmış terminal çalışma alanı: gerçek kabuklar, git projeleri, sistem sensörleri ve AI kotaları tek ekranda.',
      en: 'A Rust terminal workspace where real shells, git projects, system sensors and AI quotas share one screen.',
    },
    focus: {
      tr: 'Odak: AI ajanlarıyla çalışırken farklı terminaller ve sekmeler arasında kaybolma derdini çözmek.',
      en: 'Focus: end the context switching of AI agent work by keeping project state, quotas and shells together.',
    },
    highlights: [
      { value: '~22 MB', label: { tr: 'RAM kullanımı', en: 'RAM usage' } },
      { value: '3', label: { tr: 'platform', en: 'platforms' } },
      { value: '22', label: { tr: 'tema', en: 'themes' } },
    ],
    tags: ['Rust', 'ratatui', 'PTY / ConPTY', 'crates.io'],
  },
  {
    id: 'walkkittie',
    title: 'WalkKittie',
    category: 'Android',
    status: { tr: 'Google Play', en: 'Google Play' },
    liveUrl: 'https://play.google.com/store/apps/details?id=com.mert.paticat',
    liveLabel: { tr: 'Google Play', en: 'Google Play' },
    githubUrl: 'https://github.com/MertSoylu/WalkKittie_App',
    preview: { kind: 'phone', src: '/previews/walkkittie.webp' },
    summary: {
      tr: "Adım ve su takibini piksel pet bakımıyla birleştiren, Google Play'de yayında bir Android uygulaması.",
      en: 'A Google Play Android app that pairs step and water tracking with pixel-pet care.',
    },
    focus: {
      tr: 'Odak: Sadece sıkıcı grafikler göstermek yerine, adım attıkça büyüyen bir piksel kediyle yürüyüşü keyifli bir oyuna çevirmek.',
      en: 'Focus: move health tracking beyond counters and charts, tying it to a daily habit.',
    },
    tags: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Google Play'],
  },
  {
    id: 'harita',
    title: 'BİZ Şehir Haritası',
    category: 'Web',
    status: LIVE,
    liveUrl: 'https://harita.biztoplulugu.com.tr',
    preview: { kind: 'browser', src: '/previews/harita-live.webp' },
    summary: {
      tr: 'Supabase destekli bir topluluk platformu: 81 ilden gelen sorun bildirimlerini haritada toplar.',
      en: 'A Supabase-backed community platform that maps issue reports from all 81 provinces.',
    },
    focus: {
      tr: 'Odak: Şişkin harita kütüphanelerine boğulmadan, saf SVG ile anında açılan hafif bir harita deneyimi sunmak.',
      en: 'Focus: draw the map as library-free SVG for a light, fast data surface.',
    },
    tags: ['Next.js 16', 'Supabase', 'd3-geo', 'PostgreSQL'],
  },
  {
    id: 'typesprint',
    title: 'TypeSprint',
    category: 'Web',
    status: LIVE,
    liveUrl: 'https://typesprint.online',
    preview: { kind: 'browser', src: '/previews/typesprint-live.webp' },
    summary: {
      tr: 'Yazma hızını doğrulukla birlikte ölçen, çok dilli kelime havuzlu bir WPM uygulaması.',
      en: 'A WPM typing test that measures speed together with accuracy, using multilingual word pools.',
    },
    focus: {
      tr: 'Odak: Yanlış girişte akışı durdurarak skoru daha dürüst ve gerçekçi kılmak.',
      en: 'Focus: stop progress on wrong input so the score reflects real typing.',
    },
    tags: [
      'JavaScript',
      'WPM',
      { tr: 'Çok dilli', en: 'Multilingual' },
      { tr: 'Sıralama tablosu', en: 'Leaderboard' },
    ],
  },
  {
    id: 'msscan',
    title: 'msscan',
    category: 'Security',
    status: { tr: 'Açık kaynak', en: 'Open source' },
    githubUrl: 'https://github.com/MertSoylu/msscan',
    // README'deki yerel test laboratuvarı çıktısından kısaltılmış terminal önizlemesi.
    preview: {
      kind: 'terminal',
      title: 'msscan',
      lines: [
        { prompt: '$', text: 'msscan http://127.0.0.1:8001/ --no-tui' },
        { tone: 'accent', text: 'PROVEN VULNERABILITIES (28)' },
        { tone: 'warn', text: 'CRITICAL SQL injection in `id`' },
        { tone: 'warn', text: 'HIGH     Reflected XSS in `cb`' },
        { tone: 'warn', text: 'MEDIUM   Open redirect via `to` parameter' },
        { text: '…' },
        { tone: 'ok', text: 'UNVERIFIED CANDIDATES (1) — not counted' },
      ],
    },
    summary: {
      tr: 'Yalnızca kanıtlayabildiğini raporlayan, Rust ile yazılmış web güvenlik tarayıcısı: her bulgu kanıtı ve tekrar üreten curl komutuyla gelir.',
      en: 'A web security scanner written in Rust that only reports what it can prove: every finding ships with evidence and a reproducing curl command.',
    },
    focus: {
      tr: 'Odak: "Olası açık" listeleri yerine, zararsız biçimde tetiklenip doğrulanmış bulgular göstermek.',
      en: 'Focus: replace lists of "possible" issues with findings that were harmlessly triggered and verified.',
    },
    tags: ['Rust', 'CLI / TUI', 'Headless Chrome', 'SARIF'],
  },
  {
    id: 'aislopfixer',
    title: 'aislopfixer',
    category: 'Tool',
    status: { tr: 'Açık kaynak', en: 'Open source' },
    githubUrl: 'https://github.com/MertSoylu/aislopfixer',
    preview: { kind: 'window', src: '/previews/aislopfixer.webp' },
    summary: {
      tr: 'Bir web arayüzünün ne kadarının hazır şablon olduğunu ölçen ve sınıf listelerini projeye özel bir tasarım sistemine göre yeniden yazan Python aracı.',
      en: 'A Python tool that measures how template-like a web design is and rewrites its class lists onto a design system of its own.',
    },
    focus: {
      tr: 'Odak: "yapay zekâ yapımı gibi duruyor" hissini, API anahtarı ve LLM olmadan sayıya dökmek.',
      en: 'Focus: turn the "this looks generated" feeling into a number, with no API keys and no LLM.',
    },
    tags: ['Python', 'Textual', 'CLI / TUI', 'GitHub Action'],
  },
  {
    id: 'biztoplulugu',
    title: 'Biz Topluluğu',
    category: 'Web',
    status: LIVE,
    liveUrl: 'https://biztoplulugu.com.tr',
    preview: { kind: 'browser', src: '/previews/biztoplulugu-live.webp' },
    summary: {
      tr: 'Etkinlik, rapor ve duyuru arşivini MDX ile taşıyan, build sırasında statik üretilen topluluk sitesi.',
      en: 'A community site that carries its event, report and announcement archive in MDX, statically generated at build time.',
    },
    focus: {
      tr: 'Odak: Veritabanı maliyetine girmeden, içerik arşivini statik üretimle yıldırım hızında tutmak.',
      en: 'Focus: keep a content-heavy archive fast and low-cost with a database-free architecture.',
    },
    tags: ['Next.js', 'MDX', 'Tailwind v4', { tr: 'Statik üretim', en: 'Static generation' }],
  },
];

// Kategori → uzmanlık sayfası yolu. Terminal (Tool) kategorisinin ayrı bir sayfası yok;
// proje kartı ana sayfadaki proje bölümüne döner.
export const CATEGORY_ROUTES = { Web: '/web', Android: '/android', Security: '/cybersecurity' };

export const categoryPath = (category) => CATEGORY_ROUTES[category] ?? '/#projects';

// Proje sayfalarında ve bileşenlerde kullanılan ortak arayüz metinleri.
export const UI_COPY = {
  projectDetails: { tr: 'Proje detayı', en: 'Project details' },
  liveSite: { tr: 'Canlı site', en: 'Live site' },
  sourceCode: { tr: 'Kaynak kodu', en: 'Source code' },
  preview: { tr: 'önizleme', en: 'preview' },
  newTab: { tr: '(yeni sekmede açılır)', en: '(opens in a new tab)' },
  backHome: { tr: 'Ana sayfaya dön', en: 'Back to home' },
  backToProjects: { tr: 'Projelere dön', en: 'Back to projects' },
};

export const caseStudyPath = (id) => `/case-study/${id}`;

export const getProject = (id) => PROJECTS.find((project) => project.id === id);

export const projectsByCategory = (category) => PROJECTS.filter((project) => project.category === category);

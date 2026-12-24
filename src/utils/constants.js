import { PROJECTS, caseStudyPath } from '../data/projects';

// Personal information
export const PERSONAL_INFO = {
  name: 'Mert Soylu',
  title: 'Computer Programming Student',
  university: 'Kütahya Dumlupınar University',
  email: 's6ylumert@gmail.com',
  github: 'https://github.com/MertSoylu',
  location: 'İzmir, Turkey',
};

// Aşağıdaki bilgiler CV'den (public/cv.pdf) alınır; CV değişirse burayı da güncelle.
export const HERO_FACTS = [
  {
    value: { tr: 'crates.io', en: 'crates.io' },
    label: { tr: 'Açık kaynak aracım NOBLE yayında', en: 'My open-source tool NOBLE is published' },
  },
  {
    value: { tr: 'Google Play', en: 'Google Play' },
    label: { tr: 'WalkKittie’yi fikirden yayına çıkardım', en: 'Took WalkKittie from idea to store' },
  },
  {
    value: { tr: '3,40 / 4,00', en: '3.40 / 4.00' },
    label: { tr: 'Not ortalaması, bölüm birinciliği', en: 'GPA, top of the department' },
  },
  {
    value: { tr: 'Ocak 2027', en: 'January 2027' },
    label: { tr: 'Dersler bitiyor, geriye staj kalıyor', en: 'Courses end; the internship remains' },
  },
];

export const EDUCATION = [
  {
    period: { tr: '2025 – devam ediyor', en: '2025 – present' },
    school: {
      tr: 'Dumlupınar Üniversitesi, Simav MYO',
      en: 'Dumlupınar University, Simav Vocational School',
    },
    detail: {
      tr: 'Bilgisayar Programcılığı · AGNO 3,40/4,00, bölüm birinciliği',
      en: 'Computer Programming · GPA 3.40/4.00, top of the department',
    },
  },
  {
    period: { tr: '2024 – 2025', en: '2024 – 2025' },
    school: { tr: 'Atatürk Üniversitesi, Horasan MYO', en: 'Atatürk University, Horasan Vocational School' },
    detail: { tr: 'Bilgisayar Programcılığı (yatay geçiş)', en: 'Computer Programming (transferred)' },
  },
];

export const SKILL_GROUPS = [
  {
    label: { tr: 'Yapay zekâ ile geliştirme', en: 'Building with AI' },
    items: [
      'Claude Code',
      'Codex',
      'Google Antigravity',
      'MCP',
      { tr: 'Context yönetimi', en: 'Context management' },
    ],
  },
  {
    label: { tr: 'Diller', en: 'Languages' },
    items: ['Rust', 'Kotlin', 'Python', 'JavaScript', 'C++', 'C#'],
  },
  {
    label: { tr: 'Web', en: 'Web' },
    items: ['React', 'Next.js'],
  },
  {
    label: { tr: 'Araçlar', en: 'Tools' },
    items: ['Git', 'GitHub', 'Linux', { tr: 'Google Play yayını', en: 'Google Play publishing' }],
  },
  {
    label: { tr: 'Konuşma dili', en: 'Spoken' },
    items: [
      { tr: 'Türkçe (ana dil)', en: 'Turkish (native)' },
      { tr: 'İngilizce (B1)', en: 'English (B1)' },
    ],
  },
];

export const CV_LABEL = {
  tr: 'CV İndir',
  en: 'Download CV',
};

export const CV_PATH = '/cv.pdf';

export const SKILLS_DESCRIPTIONS = {
  web: {
    icon: 'HiCode',
    title: { tr: 'Web Geliştirme', en: 'Web Development' },
    description: {
      tr: 'React ve Tailwind ile hızlı, gözü yormayan ve bakımı kolay web arayüzleri geliştiriyorum.',
      en: 'Building fast, readable web interfaces with a product feel using React and Tailwind.',
    },
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'],
    proficiency: 80,
    link: '/web',
  },
  android: {
    icon: 'HiAcademicCap',
    title: { tr: 'Android Geliştirme', en: 'Android Development' },
    description: {
      tr: 'Cepte akıcı hissettiren, Jetpack Compose ile yazılmış native mobil uygulamalar geliştiriyorum.',
      en: 'Building mobile work around native Android, Compose, and daily-use flows.',
    },
    technologies: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'Material 3'],
    proficiency: 65,
    link: '/android',
  },
  security: {
    icon: 'HiShieldCheck',
    title: { tr: 'Siber Güvenlik', en: 'Cybersecurity' },
    description: {
      tr: 'Web güvenliği, güvenli kodlama ve güvenlik otomasyonunu kendi geliştirdiğim araçlarla pratik ediyorum.',
      en: 'Practicing web security, secure coding, and automation tools through practical projects.',
    },
    technologies: ['Python', 'Network Security', 'Encryption', 'Secure Coding'],
    proficiency: 60,
    link: '/cybersecurity',
  },
  datascience: {
    icon: 'HiChip',
    title: { tr: 'Veri Bilimi ve Derin Öğrenme', en: 'Data Science & Deep Learning' },
    description: {
      tr: 'Veri bilimi ve derin öğrenme temellerini kendi hazırladığım küçük deneylerle adım adım keşfediyorum.',
      en: 'Building data science and deep learning fundamentals through small experiments.',
    },
    technologies: ['Python', 'NumPy', 'Pandas', 'Deep Learning'],
    proficiency: 40,
    link: '/data-science',
  },
};

// Uzmanlık sayfaları arasındaki gezinme (iç sayfaların üstü ve 404).
export const SPECIALTIES = [
  { to: '/web', label: 'Web' },
  { to: '/android', label: 'Android' },
  { to: '/cybersecurity', label: { tr: 'Siber güvenlik', en: 'Cybersecurity' } },
  { to: '/data-science', label: { tr: 'Veri bilimi', en: 'Data science' } },
];

export const CERTIFICATES = [
  {
    id: 'intro-cybersecurity',
    title: { tr: 'Siber Güvenliğe Giriş', en: 'Introduction to Cybersecurity' },
    issuer: 'Cisco Networking Academy',
    date: '2024',
    fileUrl: '/certificates/Introduction_to_Cybersecurity_certificate.pdf',
    skills: ['Network Security', 'Threat Analysis', 'Cyber Defense'],
  },
];

const SITE_URL = 'https://mertsoylu.dev';
export const FOREST_SITE_URL = 'https://orman.mertsoylu.dev';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const SEO_META = {
  '/': {
    tr: {
      title: 'Mert Soylu | Staj arayan geliştirici',
      description:
        'Bilgisayar Programcılığı öğrencisi, 1 aylık zorunlu staj arıyor. Rust, Android ve web projeleri; yapay zekâ ile geliştirme.',
    },
    en: {
      title: 'Mert Soylu | Developer looking for an internship',
      description:
        'Computer Programming student looking for a 1-month internship. Rust, Android and web projects, built with AI coding agents.',
    },
    canonical: `${SITE_URL}/`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/web': {
    tr: {
      title: 'Web Geliştirme | Mert Soylu',
      description: 'JavaScript ve Next.js ile geliştirilen, yayında olan web projeleri.',
    },
    en: {
      title: 'Web Development | Mert Soylu',
      description: 'Live web projects built with JavaScript and Next.js.',
    },
    canonical: `${SITE_URL}/web`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/android': {
    tr: {
      title: 'Android Geliştirme | Mert Soylu',
      description:
        'Kotlin ve Jetpack Compose ile geliştirilen, Google Play’de yayında olan Android uygulaması.',
    },
    en: {
      title: 'Android Development | Mert Soylu',
      description: 'An Android app built with Kotlin and Jetpack Compose, live on Google Play.',
    },
    canonical: `${SITE_URL}/android`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/cybersecurity': {
    tr: {
      title: 'Siber Güvenlik | Mert Soylu',
      description: 'Rust ile yazılmış web güvenlik tarayıcısı msscan ve web güvenliği çalışmaları.',
    },
    en: {
      title: 'Cybersecurity | Mert Soylu',
      description: 'msscan, a web security scanner written in Rust, and web security work.',
    },
    canonical: `${SITE_URL}/cybersecurity`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/data-science': {
    tr: {
      title: 'Veri Bilimi | Mert Soylu',
      description: 'Veri analizi, makine öğrenmesi ve derin öğrenmede nerede olduğum ve sıradaki çalışmalar.',
    },
    en: {
      title: 'Data Science | Mert Soylu',
      description: 'Where I am in data analysis, machine learning and deep learning, and what comes next.',
    },
    canonical: `${SITE_URL}/data-science`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  ...Object.fromEntries(
    PROJECTS.map((project) => {
      const route = caseStudyPath(project.id);
      return [
        route,
        {
          tr: { title: `${project.title} proje detayı | Mert Soylu`, description: project.summary.tr },
          en: { title: `${project.title} project details | Mert Soylu`, description: project.summary.en },
          canonical: `${SITE_URL}${route}`,
          ogImage: DEFAULT_OG_IMAGE,
        },
      ];
    }),
  ),
  '/404': {
    tr: {
      title: 'Sayfa Bulunamadı | Mert Soylu',
      description: 'Aradığınız sayfa mevcut değil.',
    },
    en: {
      title: 'Page Not Found | Mert Soylu',
      description: "The page you're looking for doesn't exist.",
    },
    canonical: `${SITE_URL}/404`,
    ogImage: DEFAULT_OG_IMAGE,
  },
};

export const FALLBACK_PROJECTS = [
  {
    id: 'fallback-1',
    name: 'Portfolio Website',
    description: 'Personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.',
    html_url: 'https://github.com/MertSoylu',
    language: 'JavaScript',
    stargazers_count: 0,
  },
  {
    id: 'fallback-2',
    name: 'Android App Projects',
    description: 'Mobile projects built with Kotlin and Jetpack Compose on Android Studio.',
    html_url: 'https://github.com/MertSoylu',
    language: 'Kotlin',
    stargazers_count: 0,
  },
  {
    id: 'fallback-3',
    name: 'Cybersecurity Labs',
    description: 'Hands-on security labs and learning projects on Linux and web security basics.',
    html_url: 'https://github.com/MertSoylu',
    language: 'Python',
    stargazers_count: 0,
  },
];

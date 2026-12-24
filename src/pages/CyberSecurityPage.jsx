import { HiFingerPrint, HiShieldCheck, HiShieldExclamation, HiTerminal } from 'react-icons/hi';
import { useLanguage } from '../context/LanguageContext';
import SpecialtyPageLayout from '../components/SpecialtyPageLayout';
import ProjectShowcase from '../components/project/ProjectShowcase';
import Reveal from '../components/ui/Reveal';
import { pick, projectsByCategory } from '../data/projects';

// msscan'in mevcut kontrol listesi. Kısa teknik adlar iki dilde aynı; diğerleri doğal çevirilidir.
const SCAN_CHECKS = [
  { tr: 'XSS', en: 'XSS' },
  { tr: 'SQLi', en: 'SQLi' },
  { tr: 'Açık yönlendirme', en: 'Open redirect' },
  { tr: 'Açıkta kalan .git / .env', en: 'Exposed .git / .env' },
  { tr: 'Supabase RLS', en: 'Supabase RLS' },
  { tr: 'Firebase kuralları', en: 'Firebase rules' },
  { tr: 'Sızan API anahtarları', en: 'Leaked API keys' },
  { tr: 'Güvenlik başlıkları', en: 'Security headers' },
];

const FOCUS_AREAS = [
  {
    icon: HiShieldExclamation,
    title: { tr: 'Web açıkları', en: 'Web vulnerabilities' },
    desc: {
      tr: 'XSS, SQLi, open redirect gibi sık rastlanan açıkları ezberden değil, pratikte tespit edip anlamak.',
      en: 'Recognizing and detecting common flaws such as XSS, SQLi and open redirects.',
    },
  },
  {
    icon: HiTerminal,
    title: { tr: 'CLI otomasyonu', en: 'CLI automation' },
    desc: {
      tr: 'Tekrarlayan güvenlik kontrollerini elle yapmak yerine komut satırından otomatikleştirmek.',
      en: 'Running security checks from the terminal, the same way every time.',
    },
  },
  {
    icon: HiFingerPrint,
    title: { tr: 'Güvenli kodlama', en: 'Secure coding' },
    desc: {
      tr: 'Bir özelliği kodlarken "bunu dışarıdan biri nasıl suiistimal edebilir?" gözüyle bakabilmek.',
      en: "Bringing an attacker's perspective into everyday product and design decisions.",
    },
  },
];

const CyberSecurityPage = () => {
  const { isTurkish } = useLanguage();
  const t = (value) => pick(value, isTurkish);
  const projects = projectsByCategory('Security');

  return (
    <SpecialtyPageLayout
      routePath="/cybersecurity"
      eyebrow={t({ tr: 'Uygulama güvenliği', en: 'Application security' })}
      eyebrowIcon={<HiShieldCheck className="h-4 w-4" aria-hidden="true" />}
      title={t({ tr: 'Siber Güvenlik', en: 'Cyber Security' })}
      subtitle={t({
        tr: 'Öğrendiğim güvenlik açıklarını ve savunma yöntemlerini kendi yazdığım pratik araçlarla test ediyorum.',
        en: 'I turn the security concepts I learn into small, working and repeatable tools.',
      })}
    >
      {projects.length > 0 && (
        <section aria-labelledby="cyber-projects-heading">
          <Reveal as="h2" id="cyber-projects-heading" className="mb-8 text-h2 text-fg sm:mb-10">
            {t({ tr: 'Projeler', en: 'Projects' })}
          </Reveal>
          <div className="space-y-16 sm:space-y-20">
            {projects.map((project, index) => (
              <ProjectShowcase key={project.id} project={project} index={index} headingLevel="h3" />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="scan-checks-heading" className="mt-16 sm:mt-24">
        <Reveal as="h2" id="scan-checks-heading" className="mb-6 text-h2 text-fg">
          {t({ tr: 'Kontrol ettiği alanlar', en: 'What it checks' })}
        </Reveal>
        <Reveal delay={0.05}>
          <ul className="flex flex-wrap gap-2">
            {SCAN_CHECKS.map((check) => (
              <li key={check.en} className="check-item">
                {t(check)}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="focus-areas-heading" className="mt-16 sm:mt-24">
        <Reveal as="h2" id="focus-areas-heading" className="mb-8 text-h2 text-fg">
          {t({ tr: 'Odak alanları', en: 'Focus areas' })}
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {FOCUS_AREAS.map((area, index) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.title.en} delay={index * 0.08} className="h-full">
                <div className="card feature-tile h-full p-6">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-h4 text-fg">{t(area.title)}</h3>
                  <p className="text-body-sm text-muted">{t(area.desc)}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </SpecialtyPageLayout>
  );
};

export default CyberSecurityPage;

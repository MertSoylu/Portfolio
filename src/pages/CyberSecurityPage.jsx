import { useLanguage } from '../context/LanguageContext';
import SpecialtyPageLayout, { DetailSection } from '../components/SpecialtyPageLayout';
import { CertificateCard } from '../components/Certificates';
import InfoGrid from '../components/InfoGrid';
import ProjectShowcase, { TagList } from '../components/project/ProjectShowcase';
import { pick, projectsByCategory } from '../data/projects';
import { CERTIFICATES } from '../utils/constants';

// msscan'in mevcut kontrol listesi.
const SCAN_CHECKS = [
  'XSS',
  'SQL injection',
  { tr: 'Açık yönlendirme', en: 'Open redirect' },
  { tr: 'Açıkta kalan .git / .env', en: 'Exposed .git / .env' },
  'Supabase RLS',
  { tr: 'Firebase kuralları', en: 'Firebase rules' },
  { tr: 'Sızan API anahtarları', en: 'Leaked API keys' },
  { tr: 'Güvenlik başlıkları', en: 'Security headers' },
];

const FOCUS_AREAS = [
  {
    title: { tr: 'Web açıkları', en: 'Web vulnerabilities' },
    desc: {
      tr: 'XSS, SQL injection ve open redirect gibi sık rastlanan açıkları pratikte bulup anlamak.',
      en: 'Finding and understanding common flaws such as XSS, SQL injection and open redirects in practice.',
    },
  },
  {
    title: { tr: 'CLI otomasyonu', en: 'CLI automation' },
    desc: {
      tr: 'Tekrarlayan güvenlik kontrollerini komut satırından otomatikleştirmek.',
      en: 'Automating repetitive security checks from the command line.',
    },
  },
  {
    title: { tr: 'Güvenli kodlama', en: 'Secure coding' },
    desc: {
      tr: 'Bir özelliği yazarken “bunu dışarıdan biri nasıl suistimal eder?” diye düşünmek.',
      en: 'Asking “how could someone abuse this?” while writing a feature.',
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
      kicker={t({ tr: '~/siber-güvenlik', en: '~/cybersecurity' })}
      title={t({ tr: 'Siber güvenlik', en: 'Cybersecurity' })}
      subtitle={t({
        tr: 'Web güvenliğini, öğrendiğim açıkları bulan kendi araçlarımı yazarak çalışıyorum.',
        en: 'I study web security by writing my own tools that find the flaws I learn about.',
      })}
    >
      <div className="space-y-6">
        {projects.map((project, index) => (
          <ProjectShowcase key={project.id} project={project} eager={index === 0} />
        ))}
      </div>

      <DetailSection
        id="scan-checks"
        title={t({ tr: 'msscan neleri kontrol ediyor?', en: 'What msscan checks' })}
      >
        <TagList tags={SCAN_CHECKS} />
      </DetailSection>

      <DetailSection id="focus-areas" title={t({ tr: 'Odak alanları', en: 'Focus areas' })}>
        <InfoGrid items={FOCUS_AREAS} />
      </DetailSection>

      <DetailSection id="security-certificates" title={t({ tr: 'Sertifika', en: 'Certificate' })}>
        <div className="grid gap-4 lg:grid-cols-2">
          {CERTIFICATES.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} />
          ))}
        </div>
      </DetailSection>
    </SpecialtyPageLayout>
  );
};

export default CyberSecurityPage;

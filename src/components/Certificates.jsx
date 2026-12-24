import { FiAward, FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { CERTIFICATES } from '../utils/constants';
import SectionHeader from './home/SectionHeader';
import Reveal from './ui/Reveal';

export const CertificateCard = ({ cert }) => {
  const { isTurkish: tr } = useLanguage();
  return (
    <Reveal className="card flex items-start gap-4 p-5 sm:p-6">
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
        <FiAward size={24} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted">
          {cert.issuer} · {cert.date}
        </p>
        <h3 className="mt-1 text-lg font-bold tracking-tight">{tr ? cert.title.tr : cert.title.en}</h3>
        {cert.fileUrl && (
          <a
            className="link-underline mt-2 inline-flex items-center gap-2 text-sm font-semibold text-accent"
            href={cert.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tr ? 'Sertifikayı aç' : 'View certificate'} <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </Reveal>
  );
};

export default function Certificates() {
  const { isTurkish: tr } = useLanguage();
  if (!CERTIFICATES.length) return null;
  return (
    <section id="certificates" className="home-section container-wide">
      <SectionHeader
        kicker={tr ? '~/sertifikalar' : '~/certificates'}
        title={tr ? 'Sertifikalar' : 'Certificates'}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {CERTIFICATES.map((cert) => (
          <CertificateCard key={cert.id} cert={cert} />
        ))}
      </div>
    </section>
  );
}

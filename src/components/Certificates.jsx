import { FiAward, FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { CERTIFICATES } from '../utils/constants';
import SectionHeader from './home/SectionHeader';
import Reveal from './ui/Reveal';

export default function Certificates() {
  const { isTurkish: tr } = useLanguage();
  if (!CERTIFICATES.length) return null;
  return (
    <section
      id="certificates"
      className="home-section container-wide grid items-center gap-8 lg:grid-cols-[1fr_2fr]"
    >
      <SectionHeader
        className="!mb-0"
        kicker={tr ? 'Eğitim' : 'Training'}
        title={tr ? 'Sertifikalar' : 'Certificates'}
      />
      <div className="grid gap-4">
        {CERTIFICATES.map((cert) => (
          <Reveal key={cert.id} className="card credential">
            <div className="credential-seal">
              <FiAward size={48} strokeWidth={1.4} />
              <span>{cert.date}</span>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-medium text-muted">{cert.issuer}</p>
              <h3 className="my-3 text-2xl font-bold tracking-tight">{tr ? cert.title.tr : cert.title.en}</h3>
              <div className="flex flex-wrap gap-2">
                {cert.skills?.map((skill) => (
                  <span className="tech-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
              {cert.fileUrl && (
                <a
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent link-underline"
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tr ? 'Sertifikayı aç' : 'View certificate'} <FiArrowUpRight />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

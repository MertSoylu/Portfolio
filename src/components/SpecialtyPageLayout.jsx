import { NavLink } from 'react-router-dom';
import PageMeta from './PageMeta';
import InternshipCta from './InternshipCta';
import PageBackButton from './ui/PageBackButton';
import SectionHeader from './home/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { SPECIALTIES } from '../utils/constants';
import { pick } from '../data/projects';

/** Uzmanlık sayfasındaki tek bölüm: ana sayfadaki başlık bileşeni + ortak boşluk. */
export const DetailSection = ({ id, title, lead, children }) => (
  <section aria-labelledby={id} className="detail-section">
    <SectionHeader id={id} title={title} lead={lead} className="mb-6 sm:mb-8" />
    {children}
  </section>
);

const SpecialtyPageLayout = ({ routePath, kicker, title, subtitle, children }) => {
  const { isTurkish } = useLanguage();

  return (
    <div className="detail-shell container-wide">
      <PageMeta route={routePath} />
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 sm:mb-10">
        <PageBackButton />
        <nav className="filter-row" aria-label={isTurkish ? 'Çalışma alanları' : 'Specialties'}>
          {SPECIALTIES.map(({ to, label }) => (
            <NavLink key={to} to={to}>
              {pick(label, isTurkish)}
            </NavLink>
          ))}
        </nav>
      </div>

      <header className="detail-heading mb-10 sm:mb-12">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="section-subtitle mt-4 max-w-2xl">{subtitle}</p>
      </header>

      {children}
      <InternshipCta />
    </div>
  );
};

export default SpecialtyPageLayout;

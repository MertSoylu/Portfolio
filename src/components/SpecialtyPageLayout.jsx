import PageMeta from './PageMeta';
import PageBackButton from './ui/PageBackButton';
import Reveal from './ui/Reveal';

import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SKILLS_DESCRIPTIONS } from '../utils/constants';

const fields = [
  [SKILLS_DESCRIPTIONS.web.link, 'Web', 'Web'],
  [SKILLS_DESCRIPTIONS.android.link, 'Android', 'Android'],
  [SKILLS_DESCRIPTIONS.security.link, 'Siber güvenlik', 'Cybersecurity'],
  [SKILLS_DESCRIPTIONS.datascience.link, 'Veri bilimi', 'Data science'],
];
const SpecialtyPageLayout = ({
  routePath,
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  sideNode,
  centered = false,
  hideBackButton = false,
  backTo = '/',
  backLabel,
  children,
}) => {
  const { isTurkish } = useLanguage();
  if (centered) {
    return (
      <div className="detail-shell flex min-h-screen items-center justify-center px-5 py-28">
        {routePath && <PageMeta route={routePath} />}
        <div className="mx-auto w-full max-w-lg text-center">{children}</div>
      </div>
    );
  }

  return (
    <div className="detail-shell min-h-screen pb-20 pt-28 sm:pt-32">
      {routePath && <PageMeta route={routePath} />}
      <div className="container-wide">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          {!hideBackButton && <PageBackButton to={backTo} label={backLabel} />}
          <nav className="filter-row" aria-label={isTurkish ? 'Çalışma alanları' : 'Specialties'}>
            {fields.map(([path, tr, en]) => (
              <NavLink key={path} to={path}>
                {isTurkish ? tr : en}
              </NavLink>
            ))}
          </nav>
        </div>

        {(eyebrow || title || subtitle || sideNode) && (
          <header className="detail-heading mb-12 grid items-center gap-8 border-b border-line/10 pb-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            <div className="max-w-3xl">
              {eyebrow && (
                <Reveal as="div" className="mb-4">
                  <span className="eyebrow text-accent">
                    {eyebrowIcon}
                    {eyebrow}
                  </span>
                </Reveal>
              )}
              {title && (
                <Reveal as="h1" delay={0.05} className="text-h1 text-fg">
                  {title}
                </Reveal>
              )}
              {subtitle && (
                <Reveal as="p" delay={0.1} className="mt-5 max-w-2xl text-body-lg text-muted">
                  {subtitle}
                </Reveal>
              )}
            </div>
            {sideNode ? (
              <Reveal delay={0.15} className="w-full">
                {sideNode}
              </Reveal>
            ) : (
              <div className="field-symbol hidden lg:grid" aria-hidden="true">
                {eyebrowIcon}
              </div>
            )}
          </header>
        )}

        {children}
      </div>
    </div>
  );
};

export default SpecialtyPageLayout;

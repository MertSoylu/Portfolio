import { HiMail } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO } from '../utils/constants';

const Footer = () => {
  const { isTurkish } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: <FiGithub className="h-5 w-5" />, href: 'https://github.com/MertSoylu' },
    {
      name: 'LinkedIn',
      icon: <FiLinkedin className="h-5 w-5" />,
      href: 'https://www.linkedin.com/in/mertsoylu/',
    },
    {
      name: isTurkish ? 'E-posta' : 'Email',
      icon: <HiMail className="h-5 w-5" />,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
  ];

  return (
    <footer className="border-t border-line/10 bg-surface/60 py-12">
      <div className="container-wide">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="mb-4 flex items-center gap-3 text-2xl font-bold tracking-tight">
              <img alt="" src="/favicon.svg" width="38" height="32" /> Mert Soylu
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {isTurkish
                ? 'İzmir, Türkiye · Bilgisayar Programcılığı öğrencisi'
                : `${PERSONAL_INFO.location} · Computer Programming student`}
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {isTurkish ? 'Sayfalar' : 'Pages'}
            </h2>
            <ul className="space-y-2.5">
              {[
                { name: isTurkish ? 'Projeler' : 'Projects', href: '/#projects' },
                { name: isTurkish ? 'Hakkımda' : 'About', href: '/#about' },
                { name: isTurkish ? 'Sertifikalar' : 'Certificates', href: '/#certificates' },
                { name: isTurkish ? 'İletişim' : 'Contact', href: '/#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm font-medium text-muted transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {isTurkish ? 'Alanlar' : 'Areas'}
            </h2>
            <ul className="space-y-2.5">
              {[
                { name: 'Web', to: '/web' },
                { name: 'Android', to: '/android' },
                { name: isTurkish ? 'Siber güvenlik' : 'Cybersecurity', to: '/cybersecurity' },
                { name: isTurkish ? 'Veri bilimi' : 'Data science', to: '/data-science' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-medium text-muted transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {isTurkish ? 'Bağlantılar' : 'Connect'}
            </h2>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line/12 bg-surface text-fg transition-colors hover:border-line/25 hover:bg-surface2"
                  title={link.name}
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-line/10 pt-6 text-sm text-muted md:flex-row">
          <p>
            {isTurkish
              ? `© ${currentYear} Mert Soylu. Tüm hakları saklıdır.`
              : `© ${currentYear} Mert Soylu. All rights reserved.`}
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 text-fg hover:text-accent"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })
            }
          >
            {isTurkish ? 'Başa dön' : 'Back to top'} <FiArrowUp className="text-accent" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

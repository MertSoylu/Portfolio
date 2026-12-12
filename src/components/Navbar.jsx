import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiGithub, FiLinkedin, FiGlobe, FiSun, FiMoon } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import { useLanguage } from '../context/LanguageContext';

const SOCIALS = [
  { label: 'GitHub', icon: <FiGithub className="h-5 w-5" />, href: 'https://github.com/MertSoylu' },
  {
    label: 'LinkedIn',
    icon: <FiLinkedin className="h-5 w-5" />,
    href: 'https://www.linkedin.com/in/mertsoylu/',
  },
];

const IconToggle = ({ onClick, label, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="inline-flex h-10 min-w-10 px-2 gap-2 items-center justify-center rounded-xl text-fg transition-colors hover:border-line/25 hover:bg-surface2"
  >
    {children}
  </button>
);

const Navbar = () => {
  const { isDark, toggleDarkMode } = useDarkMode();
  const { isTurkish, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const menuToggle = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const closeMenu = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuToggle.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener('keydown', closeMenu);
    desktop.addEventListener('change', closeOnDesktop);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeMenu);
      desktop.removeEventListener('change', closeOnDesktop);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const links = [
    { label: isTurkish ? 'Hakkımda' : 'About', id: 'about' },
    { label: isTurkish ? 'Projeler' : 'Projects', id: 'projects' },
    { label: isTurkish ? 'Sertifikalar' : 'Certificates', id: 'certificates' },
    { label: isTurkish ? 'İletişim' : 'Contact', id: 'contact' },
  ];

  const goToSection = (id) => {
    setOpen(false);
    navigate('/#' + id);
  };

  const goHome = () => {
    setOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line/10 bg-canvas/85 backdrop-blur-md' : 'border-b border-line/10'
      }`}
    >
      <nav className="container-wide flex h-[76px] items-center justify-between gap-1 md:gap-3">
        <button
          type="button"
          onClick={goHome}
          className="brand group flex items-center gap-2 rounded-lg py-1 text-left"
          aria-label={isTurkish ? 'Ana sayfa' : 'Home'}
        >
          <img src="/favicon.svg" alt="" width={28} height={28} className="h-9 w-10" draggable={false} />
          <span className="font-display whitespace-nowrap text-lg font-bold tracking-[-.045em] lg:text-xl text-fg">
            Mert Soylu
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => goToSection(link.id)}
              className="rounded-full px-2.5 py-1.5 text-sm font-medium text-fg/70 transition-colors hover:text-accent lg:px-4"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <IconToggle
            onClick={toggleDarkMode}
            label={
              isTurkish
                ? isDark
                  ? 'Açık temaya geç'
                  : 'Koyu temaya geç'
                : isDark
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiSun className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiMoon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </IconToggle>

          <span className="h-5 w-px bg-line/20" />
          <IconToggle onClick={toggleLanguage} label={isTurkish ? 'Switch to English' : 'Türkçeye geç'}>
            <FiGlobe size={16} />
            <span className="text-sm font-semibold">{isTurkish ? 'TR' : 'EN'}</span>
          </IconToggle>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={
              open ? (isTurkish ? 'Menüyü kapat' : 'Close menu') : isTurkish ? 'Menüyü aç' : 'Open menu'
            }
            ref={menuToggle}
            aria-expanded={open}
            className="inline-flex h-10 min-w-10 px-2 gap-2 items-center justify-center rounded-xl text-fg transition-colors hover:border-line/25 hover:bg-surface2 lg:hidden"
          >
            {open ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line/10 bg-canvas/95 backdrop-blur-md lg:hidden"
          >
            <div className="container-wide flex max-h-[calc(100dvh-76px)] flex-col gap-1 overflow-y-auto py-4">
              {links.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => goToSection(link.id)}
                  className="rounded-xl px-3 py-3 text-left font-display text-xl font-semibold text-fg transition-colors hover:bg-surface2"
                >
                  {link.label}
                </button>
              ))}

              <div className="mt-3 flex items-center gap-3 border-t border-line/10 pt-4">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line/12 bg-surface text-fg transition-colors hover:border-line/25 hover:bg-surface2"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

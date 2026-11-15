import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { HiArrowRight, HiCode, HiShieldCheck, HiChip, HiSparkles, HiAcademicCap } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { fetchGitHubRepos } from '../utils/githubApi';
import { useLanguage } from '../context/LanguageContext';
import { SKILLS_DESCRIPTIONS } from '../utils/constants';
import SectionHeader from './home/SectionHeader';
import MagicBento from './ui/MagicBento';

const CountStat = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    let startTime = null;
    let frameId = null;
    const duration = 1300;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, end]);

  return (
    <div ref={ref}>
      <div className="font-display text-3xl font-semibold leading-none text-fg md:text-4xl">
        {count}
        {suffix}
      </div>
      <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{label}</div>
    </div>
  );
};

const About = () => {
  const { isTurkish } = useLanguage();
  const [repoCount, setRepoCount] = useState(0);

  const githubChartUrl = useMemo(() => {
    const date = new Date().toISOString().split('T')[0];
    return `https://ghchart.rshah.org/c2562f/MertSoylu?t=${date}`;
  }, []);

  useEffect(() => {
    fetchGitHubRepos()
      .then((repos) => setRepoCount(repos.length))
      .catch(() => setRepoCount(0));
  }, []);

  const skills = [
    {
      icon: <HiCode className="h-5 w-5" />,
      title: isTurkish ? SKILLS_DESCRIPTIONS.web.title.tr : SKILLS_DESCRIPTIONS.web.title.en,
      description: isTurkish
        ? 'React ve Tailwind ile hızlı, gözü yormayan ve temiz arayüzler.'
        : 'Fast, clean, and maintainable interfaces built with React and Tailwind.',
      technologies: SKILLS_DESCRIPTIONS.web.technologies,
      link: SKILLS_DESCRIPTIONS.web.link,
    },
    {
      icon: <HiAcademicCap className="h-5 w-5" />,
      title: isTurkish ? SKILLS_DESCRIPTIONS.android.title.tr : SKILLS_DESCRIPTIONS.android.title.en,
      description: isTurkish
        ? 'Cepte akıcı hissettiren, Jetpack Compose ile native mobil deneyimler.'
        : 'Smooth mobile experiences built natively with Jetpack Compose.',
      technologies: SKILLS_DESCRIPTIONS.android.technologies,
      link: SKILLS_DESCRIPTIONS.android.link,
    },
    {
      icon: <HiShieldCheck className="h-5 w-5" />,
      title: isTurkish ? SKILLS_DESCRIPTIONS.security.title.tr : SKILLS_DESCRIPTIONS.security.title.en,
      description: isTurkish
        ? 'Web açıkları, güvenli kodlama ve kendi geliştirdiğim otomasyon araçları.'
        : 'Web vulnerabilities, secure coding, and custom automation tools.',
      technologies: SKILLS_DESCRIPTIONS.security.technologies,
      link: SKILLS_DESCRIPTIONS.security.link,
    },
    {
      icon: <HiChip className="h-5 w-5" />,
      title: isTurkish ? SKILLS_DESCRIPTIONS.datascience.title.tr : SKILLS_DESCRIPTIONS.datascience.title.en,
      description: isTurkish
        ? 'Kendi hazırladığım küçük deneylerle veri bilimi ve derin öğrenme temelleri.'
        : 'Data science and deep learning fundamentals through hands-on experiments.',
      technologies: SKILLS_DESCRIPTIONS.datascience.technologies,
      link: SKILLS_DESCRIPTIONS.datascience.link,
    },
  ];

  const bentoItems = [
    {
      className: 'bento-profile',
      content: (
        <div className="flex h-full flex-col justify-center p-6">
          <HiSparkles className="mb-3 h-5 w-5 text-accent" />
          <p className="font-display text-lg font-semibold leading-snug text-fg sm:text-xl">
            {isTurkish
              ? 'Bir şeyi sadece teoride bırakmayı sevmiyorum; yeni bir şey öğrendiğim an çalışan bir koda veya küçük bir projeye döküyorum.'
              : 'I don’t like leaving things in theory; whenever I learn something new, I turn it into working code or a small project.'}
          </p>
        </div>
      ),
    },
    {
      className: 'bento-philosophy',
      content: (
        <div className="p-6 h-full flex flex-col justify-center">
          <h3 className="font-display text-xl font-semibold text-fg">
            {isTurkish ? 'Fikirden yaşayan arayüze.' : 'From idea to a living interface.'}
          </h3>
          <p className="mt-3 text-sm text-muted border-l-2 border-accent/60 pl-4">
            {isTurkish
              ? 'Gereksiz karmaşayı sevmiyorum. İster bir web arayüzü olsun ister bir CLI aracı: Önce ortadaki asıl problemi çözüp, sonra onu gözü yormayan ve hızlı çalışan bir deneyimle sunmaya odaklanıyorum.'
              : 'I keep things simple. Whether it’s a web UI or a CLI tool: first solve the actual problem cleanly, then shape it into a fast, intuitive experience.'}
          </p>
        </div>
      ),
    },
    {
      className: 'bento-github',
      content: (
        <div className="p-5 h-full flex flex-col">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-base font-semibold text-fg">GitHub</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              @MertSoylu
            </span>
          </div>
          <div className="flex-1 flex items-center overflow-hidden">
            <img
              src={githubChartUrl}
              alt={isTurkish ? 'GitHub katkı grafiği' : 'GitHub contribution chart'}
              loading="lazy"
              decoding="async"
              className="w-full object-contain"
            />
          </div>
        </div>
      ),
    },
    {
      className: 'bento-stats',
      content: (
        <div className="p-6 flex items-center gap-8">
          <CountStat end={repoCount} label={isTurkish ? 'Public repo' : 'Public repos'} />
          <CountStat end={4} label={isTurkish ? 'Odak alanı' : 'Focus areas'} />
        </div>
      ),
    },
    ...skills.map((skill) => ({
      className: 'bento-skill',
      content: (
        <div className="flex h-full flex-col p-5 sm:p-5">
          <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-surface2 text-accent sm:h-10 sm:w-10">
            {skill.icon}
          </div>
          <h4 className="mb-1.5 font-display text-base font-semibold leading-snug text-fg sm:text-lg">
            {skill.title}
          </h4>
          <p className="mb-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{skill.description}</p>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {skill.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line/12 bg-surface2 px-2 py-0.5 text-[10px] font-medium text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
          {skill.link && (
            <Link
              to={skill.link}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-strong"
            >
              {isTurkish ? 'Detaylar' : 'Details'}
              <HiArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      ),
    })),
  ];

  return (
    <section id="about" className="relative px-5 py-12 sm:py-20 md:py-24">
      <div className="container-wide">
        <style>{`
          .bento-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
          }
          .bento-card {
            position: relative;
            border-radius: 1rem;
            border: 1px solid rgb(var(--line) / 0.12);
            background: rgb(var(--surface));
            overflow: hidden;
            transition: all 0.3s ease;
            --glow-x: 50%;
            --glow-y: 50%;
            --glow-intensity: 0;
          }
          .bento-card::before {
            content: '';
            position: absolute;
            inset: 0;
            background: radial-gradient(400px circle at var(--glow-x) var(--glow-y),
              rgba(194, 86, 47, calc(var(--glow-intensity) * 0.15)) 0%,
              transparent 60%);
            pointer-events: none;
            z-index: 0;
          }
          .bento-card > * { position: relative; z-index: 1; }
          .bento-profile { grid-column: 1 / 3; }
          .bento-philosophy { grid-column: 3 / 5; grid-row: 1; }
          .bento-github { grid-column: 1 / 3; grid-row: 2; }
          .bento-stats { grid-column: 3 / 5; grid-row: 2; }
          .bento-skill { grid-column: span 1; }
          @media (max-width: 1024px) {
            .bento-grid { grid-template-columns: repeat(2, 1fr); }
            .bento-profile { grid-column: 1 / 3; }
            .bento-philosophy { grid-column: 1 / 3; grid-row: auto; }
            .bento-github { grid-column: 1 / 3; grid-row: auto; }
            .bento-stats { grid-column: 1 / 3; grid-row: auto; }
            .bento-skill { grid-column: span 1; }
          }
          @media (max-width: 640px) {
            .bento-grid { grid-template-columns: 1fr; gap: 10px; }
            .bento-profile,
            .bento-philosophy,
            .bento-github,
            .bento-stats,
            .bento-skill { grid-column: 1; grid-row: auto; }
          }
        `}</style>

        <SectionHeader
          kicker={isTurkish ? 'Profil' : 'Profile'}
          kickerIcon={<HiSparkles className="h-4 w-4" />}
          title={isTurkish ? 'Hakkımda' : 'About me'}
          lead={
            isTurkish
              ? 'Web, Android, güvenlik ve yapay zeka — aynı yaklaşım: küçük ama eksiksiz çözümler.'
              : 'Web, Android, security, and AI — same approach: small but complete solutions.'
          }
        />

        <MagicBento items={bentoItems} glowColor="194, 86, 47" />
      </div>
    </section>
  );
};

export default About;

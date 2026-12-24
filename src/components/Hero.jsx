import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO, CV_LABEL, CV_PATH, HERO_FACTS } from '../utils/constants';
import { pick, caseStudyPath } from '../data/projects';
import './hero.css';

// Ekranın sağındaki gerçek ürün görüntüleri; her biri kendi vaka incelemesine gider.
const SHOTS = [
  {
    id: 'noble',
    className: 'shot shot-main',
    src: '/previews/noble-live-720.webp',
    srcSet: '/previews/noble-live-720.webp 720w, /previews/noble-live.webp 1200w',
    sizes: '(max-width: 767px) 90vw, 560px',
    width: 720,
    height: 449,
    label: { tr: 'NOBLE · Rust terminal aracı', en: 'NOBLE · Rust terminal tool' },
    eager: true,
  },
  {
    id: 'harita',
    className: 'shot shot-side',
    src: '/previews/harita-live.webp',
    width: 960,
    height: 600,
    label: { tr: 'Şehir Haritası · web', en: 'City Map · web' },
  },
  {
    id: 'walkkittie',
    className: 'shot shot-phone',
    src: '/previews/walkkittie.webp',
    width: 414,
    height: 851,
    label: { tr: 'Android', en: 'Android' },
    alt: 'WalkKittie · Android',
  },
];

export default function Hero() {
  const { isTurkish: tr } = useLanguage();

  return (
    <section className="intro">
      <div className="container-wide intro-grid">
        <div className="intro-text">
          <span className="availability">
            {tr ? '1 aylık zorunlu staj arıyorum' : 'Looking for a 1-month internship'}
          </span>
          <h1>
            Mert Soylu<span className="text-accent">.</span>
          </h1>
          <p className="role">
            {tr ? 'Bilgisayar Programcılığı öğrencisi, İzmir' : 'Computer Programming student, İzmir'}
          </p>
          <p className="intro-copy">
            {tr
              ? 'Yapay zekâ kodlama ajanlarıyla ürün geliştiriyorum: crates.io’da yayında bir Rust terminal aracı, Google Play’de bir Android uygulaması ve canlıda web projeleri.'
              : 'I build products with AI coding agents: a Rust terminal tool published on crates.io, an Android app on Google Play and web projects running live.'}
          </p>
          <div className="intro-actions">
            <Link to="/#projects" className="btn-primary">
              {tr ? 'Projeleri incele' : 'View projects'} <FiArrowDownRight aria-hidden="true" />
            </Link>
            <a href={CV_PATH} download className="btn-secondary">
              <FiDownload aria-hidden="true" />
              {tr ? CV_LABEL.tr : CV_LABEL.en}
            </a>
          </div>
          <div className="intro-socials">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/mertsoylu/" target="_blank" rel="noreferrer">
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`}>
              <FiMail aria-hidden="true" /> {tr ? 'E-posta' : 'Email'}
            </a>
          </div>
        </div>

        <div className="shots">
          {SHOTS.map((shot) => (
            <Link key={shot.id} to={caseStudyPath(shot.id)} className={shot.className}>
              <img
                src={shot.src}
                srcSet={shot.srcSet}
                sizes={shot.sizes}
                width={shot.width}
                height={shot.height}
                alt={shot.alt || pick(shot.label, tr)}
                decoding="async"
                // React 18 bu özniteliği yalnızca küçük harfle DOM'a aktarıyor.
                // eslint-disable-next-line react/no-unknown-property
                fetchpriority={shot.eager ? 'high' : 'auto'}
              />
              <span aria-hidden="true">{pick(shot.label, tr)}</span>
            </Link>
          ))}
        </div>
      </div>

      <dl className="container-wide facts">
        {HERO_FACTS.map((fact) => (
          <div key={fact.value.en}>
            <dt>{pick(fact.label, tr)}</dt>
            <dd>{pick(fact.value, tr)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

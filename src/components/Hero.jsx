import { FiArrowDownRight, FiMail, FiGithub, FiLinkedin, FiDownload, FiTerminal } from 'react-icons/fi';
import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiKotlin,
  SiDocker,
  SiPostgresql,
} from 'react-icons/si';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO, CV_LABEL, CV_PATH } from '../utils/constants';
import AIOrbit from './AIOrbit';
import './hero.css';

const stack = [
  [SiReact, 'React'],
  [SiTypescript, 'TypeScript'],
  [SiNodedotjs, 'Node.js'],
  [SiPython, 'Python'],
  [SiKotlin, 'Kotlin'],
  [SiPostgresql, 'PostgreSQL'],
  [SiDocker, 'Docker'],
];

export default function Hero() {
  const { isTurkish: tr } = useLanguage();
  return (
    <section className="intro">
      <div className="container-wide intro-grid">
        <div className="relative z-10">
          <span className="availability">{tr ? 'Yeni projelere açığım' : 'Available for work'}</span>
          <h1>
            Mert Soylu<span className="text-accent">.</span>
          </h1>
          <p className="role">
            <FiTerminal strokeWidth={2.5} />
            {tr ? 'Full-Stack Geliştirici' : 'Full-Stack Developer'}
          </p>
          <p className="intro-copy">
            {tr
              ? 'Web ve Android için hızlı, sade uygulamalar geliştiriyorum. Siber güvenlik ve yapay zekâ üzerine de deneyler yapıyorum.'
              : 'I build fast, intuitive web and Android apps and explore cybersecurity and AI through hands-on projects.'}
          </p>
          <div className="intro-actions">
            <Link to="/#projects" className="btn-primary">
              {tr ? 'Projeleri incele' : 'View projects'} <FiArrowDownRight />
            </Link>
            <Link to="/#contact" className="btn-secondary">
              <FiMail />
              {tr ? 'İletişime geç' : 'Get in touch'}
            </Link>
          </div>
          <div className="intro-socials">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/mertsoylu/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <span className="h-5 w-px bg-line/20" />
            <a href={CV_PATH} download>
              <FiDownload size={17} />
              {tr ? CV_LABEL.tr : CV_LABEL.en}
            </a>
          </div>
        </div>
        <AIOrbit />
      </div>
      <div className="tech-strip">
        <ul className="container-wide">
          {stack.map(([Icon, name]) => (
            <li key={name}>
              <Icon />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

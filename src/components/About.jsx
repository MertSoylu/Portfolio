import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiCode, FiSmartphone, FiShield, FiCpu, FiMapPin, FiGithub } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO, SKILLS_DESCRIPTIONS } from '../utils/constants';
import { pick } from '../data/projects';
import SectionHeader from './home/SectionHeader';
import Reveal from './ui/Reveal';

const icons = { web: FiCode, android: FiSmartphone, security: FiShield, datascience: FiCpu };

export default function About() {
  const { isTurkish: tr } = useLanguage();
  const [chartFailed, setChartFailed] = useState(false);
  return (
    <section id="about" className="home-section container-wide">
      <SectionHeader kicker={tr ? 'Profil' : 'Profile'} title={tr ? 'Hakkımda' : 'About me'} />
      <div className="mb-5 grid gap-5 lg:grid-cols-2">
        <Reveal className="card feature-panel p-6 sm:p-9">
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-accent">
            <FiMapPin /> {tr ? 'İzmir, Türkiye' : PERSONAL_INFO.location}
          </p>
          <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            {tr
              ? 'Yeni bir şey öğrendiğimde ilk işim onu küçük bir projede denemek.'
              : 'When I learn something new, I try it out in a small project.'}
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            {tr
              ? 'Bazen bir terminal aracı, bazen de telefonda her gün kullanabileceğim bir uygulama yazıyorum. Arayüzü sade tutup en sık yapılan işlemleri hızlandırmayı seviyorum.'
              : 'Sometimes that’s a terminal tool, sometimes an app I use on my phone every day. I like simplifying interfaces and making everyday tasks faster.'}
          </p>
        </Reveal>
        <Reveal className="card flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-9">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-3 text-xl font-bold">
              <FiGithub /> GitHub
            </h3>
            <a
              className="flex items-center gap-1 text-sm text-accent"
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
            >
              @MertSoylu <FiArrowUpRight />
            </a>
          </div>
          {!chartFailed && (
            <img
              className="w-full"
              loading="lazy"
              decoding="async"
              width="722"
              height="112"
              src="https://ghchart.rshah.org/ff671c/MertSoylu"
              alt={tr ? 'GitHub katkı takvimi' : 'GitHub contributions'}
              onError={() => setChartFailed(true)}
            />
          )}
          <a
            className="link-underline flex w-fit items-center gap-2 text-sm font-medium"
            href={PERSONAL_INFO.github + '?tab=repositories'}
            target="_blank"
            rel="noreferrer"
          >
            {tr ? 'Açık kaynak projelerim' : 'My open source projects'}{' '}
            <FiArrowUpRight className="text-accent" />
          </a>
        </Reveal>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(SKILLS_DESCRIPTIONS).map(([key, skill]) => {
          const Icon = icons[key] || FiCode;
          return (
            <Link to={skill.link} key={key} className="card card-hover group flex flex-col p-6">
              <div className="mb-6 flex items-center justify-between">
                <Icon className="h-11 w-11 rounded-xl bg-accent/10 p-2.5 text-accent" />
                <FiArrowUpRight className="text-xl text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
              </div>
              <h3 className="mb-3 text-xl font-bold tracking-tight">{pick(skill.title, tr)}</h3>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{pick(skill.description, tr)}</p>
              <div className="flex flex-wrap gap-2">
                {skill.technologies.map((tech) => (
                  <span className="tech-tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

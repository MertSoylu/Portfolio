import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { EDUCATION, SKILL_GROUPS, SKILLS_DESCRIPTIONS } from '../utils/constants';
import { pick } from '../data/projects';
import SectionHeader from './home/SectionHeader';
import Reveal from './ui/Reveal';

export default function About() {
  const { isTurkish: tr } = useLanguage();

  return (
    <section id="about" className="home-section container-wide">
      <SectionHeader kicker={tr ? '~/hakkımda' : '~/about'} title={tr ? 'Hakkımda' : 'About me'} />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <Reveal>
          <p className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            {tr
              ? 'Yeni bir şey öğrendiğimde ilk işim onu küçük bir projede denemek.'
              : 'When I learn something new, I try it out in a small project.'}
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            {tr
              ? 'Zorunlu stajımı gerçek bir ekipte, yazılım ve yapay zekâ projelerinde çalışarak yapmak istiyorum.'
              : 'I want to do my compulsory internship in a real team, working on software and AI projects.'}
          </p>

          <h3 className="about-label">{tr ? 'Eğitim' : 'Education'}</h3>
          <ol className="timeline">
            {EDUCATION.map((item) => (
              <li key={item.period.en}>
                <p className="timeline-period">{pick(item.period, tr)}</p>
                <p className="font-semibold">{pick(item.school, tr)}</p>
                <p className="text-sm text-muted">{pick(item.detail, tr)}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal>
          <h3 className="about-label !mt-0">{tr ? 'Beceriler' : 'Skills'}</h3>
          <dl className="skill-list">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label.en}>
                <dt>{pick(group.label, tr)}</dt>
                <dd>
                  {group.items.map((item) => (
                    <span className="tech-tag" key={pick(item, tr)}>
                      {pick(item, tr)}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="about-label">{tr ? 'Alanlar' : 'Areas'}</h3>
          <ul className="area-list">
            {Object.entries(SKILLS_DESCRIPTIONS).map(([key, skill]) => (
              <li key={key}>
                <Link to={skill.link}>
                  <span>{pick(skill.title, tr)}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

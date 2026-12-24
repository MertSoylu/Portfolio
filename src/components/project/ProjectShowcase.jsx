import { Link } from 'react-router-dom';
import { HiArrowRight, HiExternalLink } from 'react-icons/hi';
import Reveal from '../ui/Reveal';
import { ProjectPreview } from '../ui/DevicePreview';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY, caseStudyPath, pick } from '../../data/projects';
import ProjectStatus from './ProjectStatus';

// Etiket metinleri string ya da { tr, en } olabilir; pick ikisini de tek yoldan okur.
export const TagList = ({ tags = [] }) => {
  const { isTurkish } = useLanguage();

  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => {
        const label = pick(tag, isTurkish);
        return (
          <li key={label} className="tech-tag">
            {label}
          </li>
        );
      })}
    </ul>
  );
};

/**
 * Projenin bağlantıları; ilki ana düğme olur. Kartlarda ilk sırada proje detayı,
 * detay sayfasında canlı site (yoksa kaynak kodu) durur.
 */
export const ProjectActions = ({ project, showDetails = true, extraLinks = [] }) => {
  const { isTurkish } = useLanguage();
  const t = (value) => pick(value, isTurkish);
  const links = [
    showDetails && { to: caseStudyPath(project.id), label: UI_COPY.projectDetails },
    project.liveUrl && { href: project.liveUrl, label: project.liveLabel || UI_COPY.liveSite },
    project.githubUrl && { href: project.githubUrl, label: UI_COPY.sourceCode },
    ...extraLinks,
  ].filter(Boolean);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {links.map(({ to, href, label }, index) => {
        const className = index === 0 ? 'btn-primary' : 'btn-secondary';
        return to ? (
          <Link key={to} to={to} className={className}>
            {t(label)}
            <HiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {t(label)}
            <HiExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{t(UI_COPY.newTab)}</span>
          </a>
        );
      })}
    </div>
  );
};

/** Uzmanlık sayfalarındaki geniş proje kartı: önizleme + metin, lg'de iki sütun. */
const ProjectShowcase = ({ project, eager = false }) => {
  const { isTurkish } = useLanguage();
  const t = (value) => pick(value, isTurkish);

  return (
    <Reveal
      as="article"
      id={project.id}
      className="card feature-panel grid scroll-mt-24 items-center gap-6 p-4 sm:p-7 lg:grid-cols-2 lg:gap-12 lg:p-8"
    >
      <ProjectPreview project={project} alt={`${project.title} ${t(UI_COPY.preview)}`} eager={eager} />

      <div className="min-w-0">
        <p className="text-sm font-semibold text-accent">
          <ProjectStatus project={project} />
        </p>
        <h2 className="mt-1.5 text-h2 text-fg">{project.title}</h2>
        <p className="mt-3 text-body-lg text-fg/80">{t(project.summary)}</p>
        <p className="mt-4 border-l-2 border-accent pl-4 text-body-sm text-muted">{t(project.focus)}</p>
        <div className="mb-6 mt-5">
          <TagList tags={project.tags} />
        </div>
        <ProjectActions project={project} />
      </div>
    </Reveal>
  );
};

export default ProjectShowcase;

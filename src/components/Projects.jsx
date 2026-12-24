import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiExternalLink, HiSparkles, HiBookOpen } from 'react-icons/hi';
import { FiGithub } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORY_LABELS, PROJECTS, UI_COPY, caseStudyPath, pick } from '../data/projects';
import SectionHeader from './home/SectionHeader';
import Reveal from './ui/Reveal';
import { TerminalPreview } from './ui/DevicePreview';
import ProjectStatus from './project/ProjectStatus';

const chipClass = 'tech-tag';
const categories = [...new Set(PROJECTS.map((project) => project.category))];

const CardLinks = ({ project, isTurkish }) => (
  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line/10 pt-4">
    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
      <HiBookOpen className="h-3.5 w-3.5" />
      {pick(UI_COPY.projectDetails, isTurkish)}
    </span>
    {(project.liveUrl || project.githubUrl) && (
      <a
        href={project.liveUrl || project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 relative z-10 rounded-lg border border-line/15 bg-surface2 px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-line/30 hover:text-fg"
      >
        {project.liveUrl ? <HiExternalLink className="h-3.5 w-3.5" /> : <FiGithub className="h-3.5 w-3.5" />}
        {project.liveUrl ? pick(project.liveLabel, isTurkish) || (isTurkish ? 'Canlı' : 'Live') : 'GitHub'}
      </a>
    )}
  </div>
);

const CardThumb = ({ project, isTurkish }) => {
  const { preview } = project;
  if (preview.kind === 'terminal') {
    return (
      <TerminalPreview
        title={preview.title}
        lines={preview.lines}
        compact
        className="h-full rounded-none border-0 shadow-none"
      />
    );
  }
  return (
    <img
      src={preview.src}
      width={960}
      height={600}
      alt={`${project.title} ${isTurkish ? 'önizleme' : 'preview'}`}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
};

// Kartın tamamı proje detayına gider (başlıktaki linkin ::after'ı kartı kaplar);
// harici link z-10 ile bunun üstünde kalır.
const ProjectCard = ({ project, isTurkish, index }) => (
  <Reveal delay={(index % 3) * 0.06} className="h-full">
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className="relative m-3 mb-0 aspect-[16/10] overflow-hidden rounded-xl bg-surface2">
        <CardThumb project={project} isTurkish={isTurkish} />
        {/* Terminal önizlemesinde alt köşe çıktı metnine denk gelir; etiket başlık çubuğunda durur. */}
        <span
          className={`absolute rounded-md bg-canvas/95 px-2.5 py-1 text-xs font-semibold text-fg backdrop-blur-sm ${
            project.preview.kind === 'terminal' ? 'right-3 top-1.5' : 'bottom-3 left-3'
          }`}
        >
          {pick(CATEGORY_LABELS[project.category], isTurkish)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-fg group-hover:text-accent">
            <Link
              to={caseStudyPath(project.id)}
              className="after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-accent"
            >
              {project.title}
            </Link>
          </h3>
          <span className="shrink-0 text-xs font-semibold text-accent">
            <ProjectStatus project={project} />
          </span>
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{pick(project.summary, isTurkish)}</p>
        <div className="my-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={pick(tag, isTurkish)} className={chipClass}>
              {pick(tag, isTurkish)}
            </span>
          ))}
        </div>
        <CardLinks project={project} isTurkish={isTurkish} />
      </div>
    </article>
  </Reveal>
);

const FeaturedProject = ({ project, isTurkish }) => (
  <Reveal className="mb-5 sm:mb-6">
    <article className="card-prominent feature-panel group relative grid overflow-hidden lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="relative m-4 mb-0 aspect-[16/10] overflow-hidden rounded-xl border border-line/10 bg-[#0c0a07] lg:m-6 lg:mr-0 lg:self-center">
        <img
          src={project.preview.src}
          alt={`${project.title} ${isTurkish ? 'ana ekranı' : 'home screen'}`}
          loading="lazy"
          decoding="async"
          width={1200}
          height={748}
          className="h-full w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-col p-5 sm:p-7 lg:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
            <HiSparkles className="h-3 w-3" />
            {isTurkish ? 'Öne çıkan' : 'Featured'}
          </span>
          <span className="text-xs font-semibold text-muted">
            {pick(CATEGORY_LABELS[project.category], isTurkish)} · <ProjectStatus project={project} />
          </span>
        </div>

        <h3 className="text-4xl font-bold tracking-tighter text-fg sm:text-5xl">{project.title}</h3>
        <p className="mt-2 line-clamp-3 text-body text-muted sm:mt-3 sm:line-clamp-none">
          {pick(project.summary, isTurkish)}
        </p>

        {project.highlights && (
          <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-line/10 py-3 sm:mt-5 sm:py-4">
            {project.highlights.map((item) => (
              <div key={item.value} className="flex flex-col">
                <dt className="order-2 text-xs font-medium text-muted">{pick(item.label, isTurkish)}</dt>
                <dd className="order-1 font-display text-lg font-semibold text-fg sm:text-xl lg:text-2xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={pick(tag, isTurkish)} className={chipClass}>
              {pick(tag, isTurkish)}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2.5 pt-5 sm:gap-3 sm:pt-6">
          <Link to={caseStudyPath(project.id)} className="btn-primary px-4 py-2 text-sm">
            <HiBookOpen className="h-4 w-4" />
            {pick(UI_COPY.projectDetails, isTurkish)}
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-4 py-2 text-sm"
            >
              <HiExternalLink className="h-4 w-4" />
              {isTurkish ? 'Site' : 'Website'}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-4 py-2 text-sm"
            >
              <FiGithub className="h-4 w-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  </Reveal>
);

const Projects = () => {
  const { isTurkish } = useLanguage();
  const [category, setCategory] = useState('all');
  const visible = PROJECTS.filter((project) => category === 'all' || project.category === category);
  const featured = visible.find((project) => project.featured);
  const others = visible.filter((project) => project !== featured);

  return (
    <section id="projects" className="home-section container-wide">
      <SectionHeader
        kicker={isTurkish ? '~/projeler' : '~/projects'}
        title={isTurkish ? 'Projeler' : 'Projects'}
        lead={
          isTurkish
            ? 'Sorunu, çözümü ve teknik kararları proje detaylarında anlattım.'
            : 'The project details explain the problem, the solution and the technical decisions.'
        }
        aside={
          <div
            className="filter-row"
            role="group"
            aria-label={isTurkish ? 'Projeleri filtrele' : 'Filter projects'}
          >
            {['all', ...categories].map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={category === key}
                onClick={() => setCategory(key)}
              >
                {key === 'all' ? (isTurkish ? 'Tümü' : 'All') : pick(CATEGORY_LABELS[key], isTurkish)}
              </button>
            ))}
          </div>
        }
      />
      <span role="status" className="sr-only">
        {visible.length} {isTurkish ? 'proje' : 'projects'}
      </span>

      {featured && <FeaturedProject project={featured} isTurkish={isTurkish} />}
      <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {others.map((project, index) => (
          <ProjectCard key={project.id} project={project} isTurkish={isTurkish} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;

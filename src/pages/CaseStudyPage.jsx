import { Link, useParams } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import {
  CATEGORY_LABELS,
  CATEGORY_ROUTES,
  PROJECTS,
  UI_COPY,
  caseStudyPath,
  categoryPath,
  getProject,
  pick,
} from '../data/projects';
import { CASE_STUDIES } from '../data/caseStudies';
import PageMeta from '../components/PageMeta';
import InfoGrid, { NumberedList } from '../components/InfoGrid';
import InternshipCta from '../components/InternshipCta';
import PageBackButton from '../components/ui/PageBackButton';
import Reveal from '../components/ui/Reveal';
import { ProjectPreview } from '../components/ui/DevicePreview';
import { ProjectActions, TagList } from '../components/project/ProjectShowcase';
import ProjectStatus from '../components/project/ProjectStatus';
import NotFoundPage from './NotFoundPage';

// Sayfadaki sabit arayüz metinleri. İçerik metinleri (sorun, çözüm, özellikler...) caseStudies.js'ten gelir.
const COPY = {
  kicker: { tr: '~/proje-detayı', en: '~/project-details' },
  overview: { tr: 'Sorun ve çözüm', en: 'Problem and solution' },
  problem: { tr: 'Sorun', en: 'Problem' },
  solution: { tr: 'Çözüm', en: 'Solution' },
  video: { tr: 'Tanıtım videosu', en: 'Promo video' },
  features: { tr: 'Öne çıkan özellikler', en: 'Key features' },
  gallery: { tr: 'Ekranlar', en: 'Screens' },
  result: { tr: 'Sonuç', en: 'Result' },
  onThisPage: { tr: 'Bu sayfada', en: 'On this page' },
  otherProjects: { tr: 'Diğer projeler', en: 'Other projects' },
};

const Section = ({ id, title, children }) => (
  <Reveal as="section" id={id} aria-labelledby={`${id}-title`} className="study-section">
    <h2 id={`${id}-title`} className="section-title">
      {title}
    </h2>
    {children}
  </Reveal>
);

const Gallery = ({ shots, t }) => (
  <div className="grid gap-5 sm:grid-cols-2">
    {shots.map((shot) => (
      <figure key={shot.src} className={shot.wide ? 'sm:col-span-2' : ''}>
        <a
          href={shot.src}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-xl border border-line/12 bg-[#0c0a07] transition-colors hover:border-accent/60"
        >
          <img
            src={shot.src}
            alt={t(shot.caption)}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
          <span className="sr-only">{t(UI_COPY.newTab)}</span>
        </a>
        <figcaption className="mt-2 text-sm text-muted">{t(shot.caption)}</figcaption>
      </figure>
    ))}
  </div>
);

const CaseStudyPage = () => {
  const { id } = useParams();
  const { isTurkish } = useLanguage();
  const project = getProject(id);
  const study = CASE_STUDIES[id];

  if (!project || !study) return <NotFoundPage />;

  const t = (value) => pick(value, isTurkish);
  const category = t(CATEGORY_LABELS[project.category]);

  // Kategorinin uzmanlık sayfası varsa oraya dön; yoksa (ör. Terminal) proje bölümüne.
  const backLabel = CATEGORY_ROUTES[project.category]
    ? t({ tr: `${category} projelerine dön`, en: `Back to ${category} projects` })
    : t(UI_COPY.backToProjects);

  // Projede olmayan bölümler (video, özellik, galeri) listeye hiç girmez.
  const sections = [
    {
      id: 'overview',
      title: t(COPY.overview),
      body: (
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {['problem', 'solution'].map((key) => (
            <div key={key}>
              <h3 className="mb-2 text-sm font-semibold text-accent">{t(COPY[key])}</h3>
              <p className="leading-7 text-fg/80">{t(study[key])}</p>
            </div>
          ))}
        </div>
      ),
    },
    study.video && {
      id: 'video',
      title: t(COPY.video),
      // preload="none": video yalnızca oynatılınca indirilir. Videoda konuşma yok
      // (müzik + ekrandaki yazılar), bu yüzden altyazı izi eklenmedi.
      body: (
        // eslint-disable-next-line jsx-a11y/media-has-caption
        <video
          aria-label={`${project.title}: ${t(COPY.video)}`}
          className="block aspect-video w-full rounded-xl border border-line/12 bg-black"
          src={study.video.src}
          poster={study.video.poster}
          controls
          preload="none"
          playsInline
        />
      ),
    },
    study.features && {
      id: 'features',
      title: t(COPY.features),
      body: <InfoGrid items={study.features} columns={2} />,
    },
    {
      id: 'decisions',
      title: t(study.decisionsTitle),
      body: <NumberedList items={t(study.decisions)} />,
    },
    study.gallery && {
      id: 'gallery',
      title: t(COPY.gallery),
      body: <Gallery shots={study.gallery} t={t} />,
    },
    {
      id: 'result',
      title: t(COPY.result),
      body: (
        <>
          <p className="mb-5 max-w-[70ch] leading-7 text-fg/80">{t(study.result)}</p>
          <TagList tags={study.resultTags} />
        </>
      ),
    },
  ].filter(Boolean);

  return (
    <div className="detail-shell container-wide">
      <PageMeta route={caseStudyPath(project.id)} />
      <div className="mb-6 sm:mb-8">
        <PageBackButton to={categoryPath(project.category)} label={backLabel} />
      </div>

      <header
        className={`grid items-center gap-8 lg:gap-14 ${
          project.preview.kind === 'phone'
            ? 'lg:grid-cols-[minmax(0,1fr)_280px]'
            : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]'
        }`}
      >
        <div className="detail-heading min-w-0">
          <p className="kicker">
            {t(COPY.kicker)}/{project.id}
          </p>
          <h1>{project.title}</h1>
          <p className="mt-3 text-sm font-semibold text-muted">
            {category} · <ProjectStatus project={project} />
          </p>
          <p className="section-subtitle mb-7 mt-4 max-w-2xl">{t(study.subtitle)}</p>
          <ProjectActions project={project} showDetails={false} extraLinks={study.extraLinks} />
        </div>
        <ProjectPreview project={project} alt={`${project.title} ${t(UI_COPY.preview)}`} eager />
      </header>

      <dl className="facts study-facts">
        {study.facts.map((fact) => (
          <div key={t(fact.label)}>
            <dt>{t(fact.label)}</dt>
            <dd>{t(fact.value)}</dd>
          </div>
        ))}
      </dl>

      <div className="grid items-start lg:grid-cols-[minmax(0,1fr)_190px] lg:gap-16">
        <div className="min-w-0">
          {sections.map(({ id: sectionId, title, body }) => (
            <Section key={sectionId} id={sectionId} title={title}>
              {body}
            </Section>
          ))}
        </div>

        {/* Yalnızca geniş ekranda: mobilde içerik zaten tek sütunluk bir akış. */}
        <nav className="study-toc" aria-label={t(COPY.onThisPage)}>
          <p>{t(COPY.onThisPage)}</p>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <nav className="study-section" aria-labelledby="other-projects">
        <h2 id="other-projects" className="section-title">
          {t(COPY.otherProjects)}
        </h2>
        <ul className="area-list area-list-3">
          {PROJECTS.filter((item) => item.id !== project.id).map((item) => (
            <li key={item.id}>
              <Link to={caseStudyPath(item.id)}>
                <span className="min-w-0">
                  {item.title}
                  <small>{t(CATEGORY_LABELS[item.category])}</small>
                </span>
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <InternshipCta />
    </div>
  );
};

export default CaseStudyPage;

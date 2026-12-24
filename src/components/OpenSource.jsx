import { useCallback, useEffect, useState } from 'react';
import { HiExternalLink, HiSparkles, HiStar } from 'react-icons/hi';
import { clearRateLimitState, fetchGitHubRepos, getGitHubProfileUrl } from '../utils/githubApi';
import { FALLBACK_PROJECTS, FOREST_SITE_URL, PERSONAL_INFO } from '../utils/constants';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, pick } from '../data/projects';
import SectionHeader from './home/SectionHeader';
import Reveal from './ui/Reveal';

const PREVIEW_COUNT = 3;

// Projesi sitede anlatılan repolarda GitHub açıklaması yerine sitedeki güncel özet gösterilir.
const summaryFor = (repo, isTurkish) => {
  const project = PROJECTS.find((item) => item.githubUrl?.toLowerCase() === repo.html_url?.toLowerCase());
  return project ? pick(project.summary, isTurkish) : repo.description;
};

const RepoRow = ({ repo, isTurkish }) => (
  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo-row group">
    <span className="repo-name">{repo.name}</span>
    <span className="repo-desc">
      {summaryFor(repo, isTurkish) || (isTurkish ? 'Açıklama eklenmemiş.' : 'No description.')}
    </span>
    <span className="repo-meta">
      {repo.language && <span>{repo.language}</span>}
      {repo.stargazers_count > 0 && (
        <span className="inline-flex items-center gap-1">
          <HiStar className="text-accent" aria-hidden="true" />
          {repo.stargazers_count}
          <span className="sr-only">{isTurkish ? ' yıldız' : ' stars'}</span>
        </span>
      )}
      <HiExternalLink className="h-4 w-4 group-hover:text-accent" aria-hidden="true" />
    </span>
  </a>
);

const OpenSource = () => {
  const { isTurkish } = useLanguage();
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');
  const [expanded, setExpanded] = useState(false);
  const [chartFailed, setChartFailed] = useState(false);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const next = await fetchGitHubRepos();
      setRepos(next.length ? next : FALLBACK_PROJECTS);
      setStatus('success');
    } catch {
      setRepos(FALLBACK_PROJECTS);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section id="open-source" className="home-section container-wide">
      <SectionHeader
        kicker={isTurkish ? '~/açık-kaynak' : '~/open-source'}
        title={isTurkish ? 'GitHub’da' : 'On GitHub'}
        aside={
          <div className="flex flex-wrap gap-2.5">
            <a
              href={FOREST_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-4 py-2 text-xs"
              aria-label={isTurkish ? 'cv-orman 3D ormanını aç' : 'Open cv-orman 3D forest'}
            >
              <HiSparkles className="h-4 w-4 text-accent" aria-hidden="true" />
              {isTurkish ? '3D orman' : '3D forest'}
            </a>
            <a
              href={getGitHubProfileUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-4 py-2 text-xs"
            >
              <HiExternalLink className="h-4 w-4" aria-hidden="true" />
              @MertSoylu
            </a>
          </div>
        }
      />

      {!chartFailed && (
        <Reveal as="a" href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="card contrib">
          <img
            loading="lazy"
            decoding="async"
            width="722"
            height="112"
            src="https://ghchart.rshah.org/ff671c/MertSoylu"
            alt={isTurkish ? 'GitHub katkı takvimi' : 'GitHub contributions'}
            onError={() => setChartFailed(true)}
          />
        </Reveal>
      )}

      {status === 'error' && (
        <p className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted">
          {isTurkish ? 'GitHub listesi yüklenemedi.' : 'The GitHub list could not load.'}
          <button
            type="button"
            className="btn-secondary px-4 py-2 text-xs"
            onClick={() => {
              clearRateLimitState();
              load();
            }}
          >
            {isTurkish ? 'Tekrar dene' : 'Retry'}
          </button>
        </p>
      )}

      {status === 'loading' ? (
        <div className="space-y-2" aria-hidden="true">
          {Array.from({ length: PREVIEW_COUNT }).map((_, index) => (
            <div key={index} className="card h-16 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <ul
            id="repo-list"
            aria-label={isTurkish ? 'GitHub repoları' : 'GitHub repositories'}
            className="card divide-y divide-line/10 overflow-hidden"
          >
            {repos.slice(0, expanded ? repos.length : PREVIEW_COUNT).map((repo) => (
              <li key={repo.id || repo.name}>
                <RepoRow repo={repo} isTurkish={isTurkish} />
              </li>
            ))}
          </ul>
          {repos.length > PREVIEW_COUNT && (
            <button
              type="button"
              className="btn-secondary mx-auto mt-5 flex w-fit"
              aria-controls="repo-list"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded
                ? isTurkish
                  ? 'Daha az göster'
                  : 'Show less'
                : (isTurkish ? 'Tüm repoları göster' : 'Show all repositories') + ` (${repos.length})`}
            </button>
          )}
        </>
      )}
    </section>
  );
};

export default OpenSource;

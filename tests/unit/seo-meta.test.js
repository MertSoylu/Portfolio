import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SEO_META } from '../../src/utils/constants';
import { PROJECTS, UI_COPY, caseStudyPath } from '../../src/data/projects';
import { CASE_STUDIES } from '../../src/data/caseStudies';

const CASE_STUDY_ROUTES = PROJECTS.map((project) => caseStudyPath(project.id));
const REQUIRED_ROUTES = [
  '/',
  '/web',
  '/android',
  '/cybersecurity',
  '/data-science',
  '/404',
  ...CASE_STUDY_ROUTES,
];

describe('SEO_META', () => {
  it('defines all expected routes', () => {
    REQUIRED_ROUTES.forEach((route) => {
      expect(SEO_META[route]).toBeDefined();
    });
  });

  it('every route exposes tr/en title and description', () => {
    REQUIRED_ROUTES.forEach((route) => {
      const meta = SEO_META[route];
      expect(meta.tr.title).toBeTruthy();
      expect(meta.tr.description).toBeTruthy();
      expect(meta.en.title).toBeTruthy();
      expect(meta.en.description).toBeTruthy();
      expect(meta.canonical).toMatch(/^https:\/\//);
      expect(meta.ogImage).toMatch(/^https:\/\//);
    });
  });

  it('all routes reference the single og-image asset', () => {
    REQUIRED_ROUTES.forEach((route) => {
      expect(SEO_META[route].ogImage).toMatch(/\/og-image\.png$/);
    });
  });

  it('canonical URLs match route paths', () => {
    expect(SEO_META['/'].canonical).toMatch(/\/$/);
    expect(SEO_META['/web'].canonical).toMatch(/\/web$/);
    expect(SEO_META['/android'].canonical).toMatch(/\/android$/);
    expect(SEO_META['/cybersecurity'].canonical).toMatch(/\/cybersecurity$/);
    expect(SEO_META['/data-science'].canonical).toMatch(/\/data-science$/);
  });

  it('every case study canonical matches its own route', () => {
    CASE_STUDY_ROUTES.forEach((route) => {
      expect(SEO_META[route].canonical).toBe(`https://www.mertsoylu.dev${route}`);
    });
  });

  it('only the 404 page is kept out of search results', () => {
    const hidden = Object.keys(SEO_META).filter((route) => SEO_META[route].robots);
    expect(hidden).toEqual(['/404']);
    expect(SEO_META['/404'].robots).toBe('noindex');
  });

  it('sitemap lists exactly the indexable routes', () => {
    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    const indexable = Object.values(SEO_META)
      .filter((meta) => !meta.robots)
      .map((meta) => meta.canonical);
    expect(listed.sort()).toEqual(indexable.sort());
  });

  it('index.html and robots.txt use the same host as the canonical URLs', () => {
    const { origin } = new URL(SEO_META['/'].canonical);
    ['index.html', 'public/robots.txt'].forEach((file) => {
      const hosts = readFileSync(file, 'utf8').match(/https:\/\/(www\.)?mertsoylu\.dev/g);
      expect([...new Set(hosts)], file).toEqual([origin]);
    });
  });
});

describe('project data', () => {
  it('every project has a case study with bilingual content', () => {
    PROJECTS.forEach((project) => {
      const study = CASE_STUDIES[project.id];
      expect(study, project.id).toBeDefined();
      ['subtitle', 'problem', 'solution', 'result'].forEach((field) => {
        expect(study[field].tr, `${project.id}.${field}.tr`).toBeTruthy();
        expect(study[field].en, `${project.id}.${field}.en`).toBeTruthy();
      });
      expect(study.decisions.tr.length).toBe(study.decisions.en.length);
    });
  });

  it('project pages are called "proje detayı" / "project details"', () => {
    expect(UI_COPY.projectDetails).toEqual({ tr: 'Proje detayı', en: 'Project details' });
    CASE_STUDY_ROUTES.forEach((route) => {
      expect(SEO_META[route].tr.title).toContain('proje detayı');
      expect(SEO_META[route].en.title).toContain('project details');
    });
  });

  it('project ids are unique and exactly one project is featured', () => {
    const ids = PROJECTS.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(PROJECTS.filter((project) => project.featured)).toHaveLength(1);
  });
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { LanguageProvider } from '../../src/context/LanguageContext';
import { PROJECTS } from '../../src/data/projects';
import OpenSource from '../../src/components/OpenSource';

describe('OpenSource', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('lists real project repositories when GitHub cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    render(
      <LanguageProvider>
        <OpenSource />
      </LanguageProvider>,
    );

    await screen.findByText('The GitHub list could not load.');
    const links = within(screen.getByRole('list')).getAllByRole('link');
    const projectRepos = PROJECTS.map((project) => project.githubUrl).filter(Boolean);
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => expect(projectRepos).toContain(link.getAttribute('href')));
  });
});

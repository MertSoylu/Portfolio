import { beforeEach, describe, expect, it, vi } from 'vitest';

const repo = (overrides = {}) => ({
  id: 1,
  name: 'noble',
  html_url: 'https://github.com/MertSoylu/noble',
  updated_at: '2026-12-01T00:00:00Z',
  stargazers_count: 1,
  ...overrides,
});

const respondWith = (body) =>
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Map(),
      json: () => Promise.resolve(body),
    }),
  );

describe('fetchGitHubRepos with a cached list', () => {
  // Sayfa yenilemesini taklit eder: bellek boşalır, sessionStorage kalır.
  const reload = async () => {
    vi.resetModules();
    return import('../../src/utils/githubApi');
  };

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    respondWith([repo()]);
    await (await reload()).fetchGitHubRepos();
  });

  it('returns the cached list, then announces changed stars', async () => {
    respondWith([repo({ stargazers_count: 42 })]);
    const api = await reload();
    const onUpdate = vi.fn();
    api.onReposUpdate(onUpdate);

    expect((await api.fetchGitHubRepos())[0].stargazers_count).toBe(1);
    await vi.waitFor(() => expect(onUpdate).toHaveBeenCalledTimes(1));
    expect(onUpdate.mock.calls[0][0][0].stargazers_count).toBe(42);
  });

  it('stays quiet when nothing changed', async () => {
    const api = await reload();
    const onUpdate = vi.fn();
    api.onReposUpdate(onUpdate);

    await api.fetchGitHubRepos();
    await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    await new Promise((resolve) => setTimeout(resolve));
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('does not refresh in the background while GitHub asked us to wait', async () => {
    localStorage.setItem(
      'github_api_rate_limit',
      JSON.stringify({ windowStart: Date.now(), requestCount: 0, blockedUntil: Date.now() + 60_000 }),
    );
    respondWith([repo()]);
    const api = await reload();

    expect(await api.fetchGitHubRepos()).toHaveLength(1);
    expect(fetch).not.toHaveBeenCalled();
  });
});

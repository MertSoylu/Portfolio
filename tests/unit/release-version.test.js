import { beforeEach, describe, expect, it, vi } from 'vitest';

const respond = (body, status = 200) =>
  vi.fn().mockResolvedValue({
    ok: status === 200,
    status,
    headers: new Map(),
    json: () => Promise.resolve(body),
  });

describe('fetchLatestReleaseVersion', () => {
  let fetchLatestReleaseVersion;

  beforeEach(async () => {
    vi.resetModules();
    localStorage.clear();
    ({ fetchLatestReleaseVersion } = await import('../../src/utils/githubApi'));
  });

  it('strips the leading v from the latest release tag', async () => {
    vi.stubGlobal('fetch', respond({ tag_name: 'v1.16.3' }));
    await expect(fetchLatestReleaseVersion('noble')).resolves.toBe('1.16.3');
  });

  it('returns null when rate limited and nothing is cached', async () => {
    vi.stubGlobal('fetch', respond({}, 403));
    await expect(fetchLatestReleaseVersion('noble')).resolves.toBeNull();
  });

  it('falls back to the last known version when the request fails', async () => {
    localStorage.setItem('github_release_cache_noble', JSON.stringify({ version: '1.16.0', timestamp: 0 }));
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await expect(fetchLatestReleaseVersion('noble')).resolves.toBe('1.16.0');
  });
});

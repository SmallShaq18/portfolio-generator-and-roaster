import { describe, it, expect, vi } from 'vitest';
import { fetchGitHubProfile, fetchPortfolioUrl } from '../services/fetchService';

describe('U6 Advanced Roast Sources (GitHub & URL Fetching & SSRF Protection)', () => {
  it('rejects invalid or empty GitHub usernames', async () => {
    await expect(fetchGitHubProfile('   ')).rejects.toThrow('Invalid GitHub username');
    await expect(fetchGitHubProfile('invalid/user@name')).rejects.toThrow('Invalid GitHub username');
  });

  it('rejects non-HTTPS URLs for URL roast', async () => {
    await expect(fetchPortfolioUrl('http://example.com')).rejects.toThrow('Only secure HTTPS URLs are supported');
    await expect(fetchPortfolioUrl('ftp://example.com')).rejects.toThrow('Only secure HTTPS URLs are supported');
  });

  it('blocks SSRF attempts against internal/private IP addresses and localhost', async () => {
    const internalUrls = [
      'https://localhost/admin',
      'https://127.0.0.1/secret',
      'https://10.0.0.1/metadata',
      'https://192.168.1.1/',
      'https://172.16.0.1/',
      'https://169.254.169.254/latest/meta-data/',
      'https://[::1]/',
      'https://my-service.local/',
      'https://internal.corp/'
    ];

    for (const url of internalUrls) {
      await expect(fetchPortfolioUrl(url)).rejects.toThrow('Access to internal or private network addresses is forbidden');
    }
  });

  it('validates URL parse errors', async () => {
    await expect(fetchPortfolioUrl('not-a-url')).rejects.toThrow('Invalid portfolio URL provided');
  });
});

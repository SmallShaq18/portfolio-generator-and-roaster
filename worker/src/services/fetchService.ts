export async function fetchGitHubProfile(username: string): Promise<string> {
  if (!username || typeof username !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(username.trim())) {
    throw new Error('Invalid GitHub username');
  }
  const cleanUsername = username.trim();

  const headers: Record<string, string> = {
    'User-Agent': 'Portfolio-Roaster-Cloudflare',
    'Accept': 'application/vnd.github.v3+json',
  };

  try {
    const userRes = await fetch(`https://api.github.com/users/${cleanUsername}`, { headers });
    if (!userRes.ok) {
      if (userRes.status === 404) throw new Error('GitHub user not found');
      if (userRes.status === 403 || userRes.status === 429) throw new Error('GitHub API rate limit exceeded. Please try again later.');
      throw new Error(`GitHub API error: ${userRes.statusText}`);
    }
    const userData: any = await userRes.json();

    const reposRes = await fetch(`https://api.github.com/users/${cleanUsername}/repos?sort=updated&per_page=5`, { headers });
    let reposData: any[] = [];
    if (reposRes.ok) {
      reposData = await reposRes.json();
    }

    const bio = userData.bio ? `Bio: ${userData.bio}` : '';
    const name = userData.name ? `Name: ${userData.name}` : `Username: ${userData.login}`;
    const company = userData.company ? `Company: ${userData.company}` : '';
    const location = userData.location ? `Location: ${userData.location}` : '';
    const publicRepos = `Public Repos: ${userData.public_repos}`;
    const followers = `Followers: ${userData.followers}`;

    const repoSummaries = reposData.map((repo: any) => {
      return `- ${repo.name} (${repo.language || 'Unknown'}): ${repo.description || 'No description'} [⭐ ${repo.stargazers_count}, 🔀 ${repo.forks_count}]`;
    }).join('\n');

    return `GitHub Profile Review for ${cleanUsername}:
${name}
${bio}
${company}
${location}
${publicRepos}
${followers}

Top Recent Repositories:
${repoSummaries || 'No public repositories found.'}`;
  } catch (err: any) {
    if (err.message.includes('not found') || err.message.includes('rate limit') || err.message.includes('Invalid GitHub username')) {
      throw err;
    }
    throw new Error('Failed to fetch GitHub profile data');
  }
}

export async function fetchPortfolioUrl(rawUrl: string): Promise<string> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    console.warn('[fetchPortfolioUrl] invalid URL parse:', rawUrl);
    throw new Error('Invalid portfolio URL provided');
  }

  if (parsed.protocol !== 'https:') {
    throw new Error('Only secure HTTPS URLs are supported for URL roast');
  }

  const hostname = parsed.hostname.toLowerCase();

  // SSRF Protection: block local, private, and loopback IPs/hostnames
  const blockedPatterns = [
    /^localhost$/,
    /^127\./,
    /^10\./,
    /^192\.168\./,
    /^172\.(1[6-9]|2[0-9]|3[0-1])\./,
    /^169\.254\./,
    /^0\.0\.0\.0/,
    /\[::1\]/,
    /\.local$/,
    /\.internal$/,
    /\.corp$/,
    /\.lan$/,
    /\.home$/,
  ];

  for (const pattern of blockedPatterns) {
    if (pattern.test(hostname)) {
      throw new Error('Access to internal or private network addresses is forbidden');
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(parsed.toString(), {
      headers: {
        'User-Agent': 'PortfolioRoasterBot/1.0 (+https://portfolio-roaster.pages.dev)',
        'Accept': 'text/html,application/xhtml+xml',
      },
      signal: controller.signal,
      redirect: 'follow',
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Failed to fetch URL: HTTP ${res.status}`);
    }

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml') && !contentType.includes('text/plain')) {
      throw new Error('URL did not return valid HTML content');
    }

    const contentLength = res.headers.get('content-length');
    if (contentLength && parseInt(contentLength, 10) > 1024 * 1024) {
      throw new Error('Page content too large (max 1MB)');
    }

    const html = await res.text();
    if (html.length > 1024 * 1024) {
      throw new Error('Page content too large (max 1MB)');
    }

    // Strip scripts, styles, and HTML tags to extract clean text summary
    const cleanText = html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) {
      throw new Error('Could not extract readable text from the provided URL');
    }

    // Truncate to 5000 chars max
    return `Portfolio Website Content from ${parsed.toString()}:\n\n${cleanText.slice(0, 5000)}`;
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error('URL fetch timed out after 5 seconds');
    }
    if (err.message.includes('forbidden') || err.message.includes('HTTPS') || err.message.includes('large') || err.message.includes('HTML') || err.message.includes('Invalid portfolio URL')) {
      throw err;
    }
    throw new Error('Failed to fetch and analyze portfolio URL');
  }
}

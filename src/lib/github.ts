import type { GitHubEvent } from '@/types';

export async function getGitHubActivity(username: string): Promise<GitHubEvent[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/events/public`,
      {
        next: { revalidate: 3600 },
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'ayan-portfolio',
        },
      }
    );

    if (!res.ok) {
      console.warn(`GitHub API returned ${res.status}`);
      return [];
    }

    const data = await res.json();
    return data.slice(0, 8);
  } catch (error) {
    console.warn('Failed to fetch GitHub activity:', error);
    return [];
  }
}

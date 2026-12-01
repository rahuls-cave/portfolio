import { useEffect, useState } from 'react';
import { GitHubRepo, GitHubUser } from '../types/portfolio';

export interface GitHubAccountState {
  status: 'loading' | 'ready' | 'error';
  user: GitHubUser | null;
  repos: GitHubRepo[];
  errorMessage: string | null;
}

export function useGitHubAccount(username: string): GitHubAccountState {
  const [state, setState] = useState<GitHubAccountState>({
    status: 'loading',
    user: null,
    repos: [],
    errorMessage: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadAccount() {
      try {
        const headers: HeadersInit = {
          Accept: 'application/vnd.github+json',
        };

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
            headers,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
            { signal: controller.signal, headers },
          ),
        ]);

        if (!userRes.ok) {
          throw new Error(
            userRes.status === 403
              ? 'GitHub API rate limit reached for this session.'
              : `GitHub API returned ${userRes.status}.`,
          );
        }

        const user = (await userRes.json()) as GitHubUser;
        const repos = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];

        setState({
          status: 'ready',
          user,
          repos,
          errorMessage: null,
        });
      } catch (err) {
        if (controller.signal.aborted) return;
        setState({
          status: 'error',
          user: null,
          repos: [],
          errorMessage:
            err instanceof Error
              ? err.message
              : 'Unable to reach GitHub public API.',
        });
      }
    }

    loadAccount();
    return () => controller.abort();
  }, [username]);

  return state;
}

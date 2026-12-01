import React from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useGitHubAccount } from '../hooks/useGitHubData';
import { GitHubIdentity } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const GitHubAccountCard: React.FC<{ identity: GitHubIdentity }> = ({
  identity,
}) => {
  const account = useGitHubAccount(identity.username);
  const originalRepos = account.repos.filter((repo) => !repo.fork).slice(0, 4);

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-[#F8FAFC] dark:bg-[#11161D] p-6 sm:p-7">
      <div>
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-5">
          <div>
            <p className="font-mono text-xs text-[#1A73E8] dark:text-[#38BDF8]">
              {identity.label}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              @{identity.username}
            </h3>
            <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {identity.roleDescription}
            </p>
          </div>

          <a
            href={identity.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#0B0F14] px-3.5 text-xs font-medium text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#1A73E8] dark:hover:border-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
          >
            <span>Open Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Live GitHub Profile Stats */}
        {account.status === 'loading' && (
          <p className="mt-5 text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
            Loading public repositories for @{identity.username}...
          </p>
        )}

        {account.status === 'error' && (
          <p className="mt-5 text-xs text-[#475569] dark:text-[#94A3B8]">
            {account.errorMessage ?? 'Live GitHub preview unavailable.'} Visit{' '}
            <a
              href={identity.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1A73E8] dark:text-[#38BDF8] underline underline-offset-4"
            >
              {identity.url}
            </a>{' '}
            directly.
          </p>
        )}

        {account.status === 'ready' && account.user && (
          <div className="mt-5">
            <div className="flex items-center gap-6 text-xs font-mono text-[#475569] dark:text-[#94A3B8] pb-4 border-b border-slate-200 dark:border-white/[0.06] tabular-nums">
              <span>
                Public Repos:{' '}
                <strong className="text-[#0F172A] dark:text-[#F1F5F9]">
                  {account.user.public_repos}
                </strong>
              </span>
              <span>
                Followers:{' '}
                <strong className="text-[#0F172A] dark:text-[#F1F5F9]">
                  {account.user.followers}
                </strong>
              </span>
            </div>

            {originalRepos.length > 0 && (
              <ul className="mt-4 divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                {originalRepos.map((repo) => (
                  <li key={repo.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] hover:text-[#1A73E8] dark:hover:text-[#38BDF8] transition-colors truncate"
                      >
                        <GitFork className="h-3.5 w-3.5 shrink-0 text-[#475569] dark:text-[#94A3B8]" />
                        <span className="truncate">{repo.name}</span>
                      </a>
                      <div className="flex items-center gap-3 text-xs font-mono text-[#475569] dark:text-[#94A3B8] shrink-0 tabular-nums">
                        {repo.language && <span>{repo.language}</span>}
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const GitHubProfiles: React.FC = () => {
  return (
    <section
      id="github-profiles"
      aria-labelledby="github-profiles-heading"
      className="border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#0D1219] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          id="github-profiles-heading"
          title="GitHub Profiles"
          subtitle="Two separate GitHub accounts maintained for distinct workflows: personal development (@rahuls-cave) and cybersecurity projects (@rcryptx)."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROFILE.githubAccounts.map((identity) => (
            <GitHubAccountCard key={identity.id} identity={identity} />
          ))}
        </div>
      </div>
    </section>
  );
};

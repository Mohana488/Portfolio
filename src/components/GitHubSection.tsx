import React, { useEffect, useState } from 'react';
import { ArrowUpRight, GitCommit, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { GitHubRepoSummary } from './ProjectsSection';

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

interface GitHubRepo extends GitHubRepoSummary {
  id: number;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

interface ContributionsResponse {
  total?: { lastYear?: number };
}

interface GitHubSectionProps {
  onReposLoaded: (repos: GitHubRepoSummary[]) => void;
}

function formatEventLabel(event: GitHubEvent): string {
  switch (event.type) {
    case 'PushEvent':
      return 'Pushed commits to';
    case 'CreateEvent':
      return 'Created repository or branch in';
    case 'WatchEvent':
      return 'Starred';
    case 'ForkEvent':
      return 'Forked';
    case 'PullRequestEvent':
      return 'Opened or updated pull request in';
    case 'IssuesEvent':
      return 'Updated issue in';
    default:
      return 'Contributed to';
  }
}

export const GitHubSection: React.FC<GitHubSectionProps> = ({ onReposLoaded }) => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [totalLastYear, setTotalLastYear] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchGitHubData = async () => {
    setLoading(true);
    setErrorMsg(null);
    const username = PROFILE.githubUsername;

    try {
      const [userRes, reposRes, eventsRes, contribRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        fetch(`https://api.github.com/users/${username}/events/public?per_page=15`),
        fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      ]);

      let anySucceeded = false;

      if (userRes.status === 'fulfilled' && userRes.value.ok) {
        const userData: GitHubUser = await userRes.value.json();
        setUser(userData);
        anySucceeded = true;
      }

      if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
        const repoData: GitHubRepo[] = await reposRes.value.json();
        setRepos(repoData);
        onReposLoaded(repoData);
        anySucceeded = true;
      }

      if (eventsRes.status === 'fulfilled' && eventsRes.value.ok) {
        const eventData: GitHubEvent[] = await eventsRes.value.json();
        setEvents(eventData.slice(0, 5));
        anySucceeded = true;
      }

      if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
        const contribData: ContributionsResponse = await contribRes.value.json();
        if (typeof contribData.total?.lastYear === 'number') {
          setTotalLastYear(contribData.total.lastYear);
        }
        anySucceeded = true;
      }

      if (!anySucceeded) {
        setErrorMsg(
          'Live GitHub API data is temporarily unavailable (rate limit or network restriction). Use the profile button to view live statistics on GitHub.'
        );
      }
    } catch {
      setErrorMsg(
        'Could not reach GitHub API from this browser session. Visit github.com/Mohana488 directly for live activity.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchGitHubData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="github" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
              GitHub Activity
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Live code &amp; contribution record for @{PROFILE.githubUsername}.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Synced directly from the public GitHub profile without fabricated metrics.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void fetchGitHubData()}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-60 min-h-[40px]"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Refresh</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#181717] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 text-center">
            <p className="text-sm font-medium text-slate-600">
              Fetching live GitHub profile, repositories, and contribution calendar for @{PROFILE.githubUsername}...
            </p>
          </div>
        )}

        {/* Error / Fallback State */}
        {!loading && errorMsg && (
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                GitHub Profile: @{PROFILE.githubUsername}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{errorMsg}</p>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg shrink-0"
            >
              <span>Open github.com/{PROFILE.githubUsername}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Live Data View */}
        {!loading && !errorMsg && (
          <div className="space-y-8">
            {/* Contribution Statistics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-5">
                <p className="text-xs font-medium text-slate-500">GitHub Handle</p>
                <p className="mt-1 text-xl font-bold text-slate-900 font-mono">
                  @{user?.login ?? PROFILE.githubUsername}
                </p>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-5">
                <p className="text-xs font-medium text-slate-500">Public Repositories</p>
                <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                  {user ? user.public_repos : repos.length}
                </p>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-5">
                <p className="text-xs font-medium text-slate-500">Contributions (Last Year)</p>
                <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                  {totalLastYear !== null ? totalLastYear : '—'}
                </p>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-5">
                <p className="text-xs font-medium text-slate-500">Followers / Following</p>
                <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                  {user ? `${user.followers} / ${user.following}` : '—'}
                </p>
              </div>
            </div>

            {/* Repositories & Activity Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Public Repositories */}
              <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900 mb-4">
                  Public Repositories
                </h3>
                {repos.length > 0 ? (
                  <div className="divide-y divide-slate-200">
                    {repos.map((repo) => (
                      <div key={repo.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1"
                          >
                            <span className="truncate">{repo.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                          <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                            {repo.description || 'Repository hosted on GitHub.'}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-500 shrink-0 tabular-nums">
                          {repo.language && <span>{repo.language}</span>}
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5" aria-hidden="true" />
                            {repo.stargazers_count}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-600">
                    No public repositories returned yet on @{PROFILE.githubUsername}. Visit GitHub to inspect all public or recently pushed work.
                  </p>
                )}
              </div>

              {/* Activity Overview */}
              <div className="lg:col-span-5 bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900 mb-4">
                  Recent Activity Overview
                </h3>
                {events.length > 0 ? (
                  <ul className="space-y-3.5">
                    {events.map((ev) => (
                      <li key={ev.id} className="flex items-start gap-2.5 text-sm">
                        <GitCommit className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-slate-700 leading-snug">
                            {formatEventLabel(ev)}{' '}
                            <a
                              href={`https://github.com/${ev.repo.name}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-slate-900 hover:text-[#1D4ED8] break-all"
                            >
                              {ev.repo.name}
                            </a>
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {new Date(ev.created_at).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-600 leading-relaxed">
                    No recent public activity events in the last 90 days. Public commits and repository updates appear here automatically when pushed to GitHub.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

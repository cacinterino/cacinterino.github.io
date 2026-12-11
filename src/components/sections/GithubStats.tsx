import { useEffect, useState } from 'react';
import CountUp from '../ui/CountUp';
import { SITE } from '../../data/content';

interface GithubUser {
  public_repos: number;
  followers: number;
  created_at: string;
}

type Status = 'loading' | 'ready' | 'error';

export default function GithubStats() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${SITE.githubUsername}`)
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json();
      })
      .then((data: GithubUser) => {
        if (!cancelled) {
          setUser(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const since = user ? new Date(user.created_at).getFullYear() : null;

  return (
    <a
      href={SITE.github}
      target="_blank"
      rel="noreferrer"
      className="glass-card glass-card--hover block p-5 group"
      aria-label="View GitHub profile"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
          Live from GitHub
        </span>
        <span className="text-text-muted group-hover:text-accent transition-colors">↗</span>
      </div>

      {status === 'error' ? (
        <p className="text-sm text-text-secondary">
          Couldn&apos;t reach the GitHub API right now — visit{' '}
          <span className="text-accent">@{SITE.githubUsername}</span> directly.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          <div>
            <div className="text-2xl font-extrabold text-text-primary font-mono">
              {status === 'ready' && user ? <CountUp to={user.public_repos} /> : '—'}
            </div>
            <div className="text-[11px] text-text-muted uppercase tracking-wide leading-tight mt-1">
              Public repos
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-text-primary font-mono">
              {status === 'ready' && user ? <CountUp to={user.followers} /> : '—'}
            </div>
            <div className="text-[11px] text-text-muted uppercase tracking-wide leading-tight mt-1">
              Followers
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-text-primary font-mono">
              {since ?? '—'}
            </div>
            <div className="text-[11px] text-text-muted uppercase tracking-wide leading-tight mt-1">
              On GitHub since
            </div>
          </div>
        </div>
      )}
    </a>
  );
}

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Github, Users } from 'lucide-react';
import { FEATURED_REPOS, PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './motion/MotionPrimitives';

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

export function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);

  useEffect(() => {
    let cancelled = false;
    const loadProfile = async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${PROFILE.githubUsername}`);
        if (!res.ok) return;
        const data = (await res.json()) as GitHubUser;
        if (!cancelled) setUser(data);
      } catch {
        // Fallback to supplied static profile stats if rate-limited or offline.
      }
    };
    loadProfile();
    return () => {
      cancelled = true;
    };
  }, []);

  const publicRepos = user?.public_repos ?? 79;
  const followers = user?.followers ?? 12;

  return (
    <section id="github" className="relative py-20 lg:py-24 border-t border-slate-800/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="[&>div]:mb-7">
          <SectionHeader
            eyebrow="GitHub Integration"
            title="Open Source & Public Repositories."
            description="Explore selected public DevOps, cloud observability, incident automation, and Kubernetes repositories on GitHub."
            align="center"
          />
        </div>

        {/* Compact Horizontal GitHub Profile Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
          className="mb-6 rounded-2xl px-5 py-5 sm:px-7 sm:py-5 lg:px-8 lg:py-6 glass-card gradient-border-subtle border border-cyan-500/25 shadow-[0_0_36px_-18px_rgba(6,182,212,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6"
        >
          {/* Left: Existing Avatar + Identity */}
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#080D18] border border-cyan-500/40 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_18px_-6px_rgba(34,211,238,0.45)]">
              {user?.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={`${PROFILE.name} GitHub profile`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Github className="w-7 h-7 text-cyan-300" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <h3 className="text-lg sm:text-xl font-bold text-[#F5F7FA] tracking-tight truncate">
                  {user?.name || PROFILE.name}
                </h3>
                <span className="text-xs font-mono text-cyan-300 truncate">
                  @{PROFILE.githubUsername}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#91A0B8] mt-1 leading-snug">
                AWS DevOps Engineer | Kubernetes | Terraform | GitOps
              </p>
            </div>
          </div>

          {/* Middle & Right: Stats + Compact CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 shrink-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-6 sm:border-x border-slate-800/90 sm:px-6">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-lg font-extrabold font-display gradient-text leading-none tabular-nums">
                    {publicRepos}
                  </p>
                  <p className="text-[11px] font-mono text-[#91A0B8] mt-1 sm:whitespace-nowrap">
                    Public Repositories
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-lg font-extrabold font-display gradient-text leading-none tabular-nums">
                    {followers}
                  </p>
                  <p className="text-[11px] font-mono text-[#91A0B8] mt-1 whitespace-nowrap">
                    Followers
                  </p>
                </div>
              </div>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#080D18] bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 hover:brightness-110 transition-all shadow-[0_0_20px_-6px_rgba(34,211,238,0.6)] whitespace-nowrap"
            >
              <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
              Visit GitHub Profile
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Four Symmetrical Repository Cards (2x2 desktop/tablet, 1-col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {FEATURED_REPOS.map((repo, idx) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="h-full"
            >
              <TiltCard className="h-full rounded-2xl">
                <article className="group rounded-2xl p-6 glass-card glass-card-hover flex flex-col h-full border border-cyan-500/20">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#080D18] border border-cyan-500/35 flex items-center justify-center text-cyan-300 shrink-0 group-hover:border-cyan-400/70 transition-colors">
                      <Github className="w-5 h-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-cyan-200 bg-cyan-500/12 border border-cyan-500/30 text-right">
                      {repo.category}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-[#F5F7FA] leading-snug mb-2.5">
                    {repo.name}
                  </h4>

                  <p className="text-sm text-[#91A0B8] leading-relaxed mb-5 line-clamp-3">
                    {repo.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {repo.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono text-sky-200 bg-[#080D18]/85 border border-slate-700/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-semibold text-cyan-200 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/35 hover:border-cyan-400/65 transition-all"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    View Repository
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

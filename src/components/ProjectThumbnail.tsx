import React, { useState } from 'react';
import {
  Activity,
  Code2,
  Compass,
  FolderGit2,
  GlobeLock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { ProjectItem, ProjectVisualMotif } from '../types/portfolio';

interface ProjectThumbnailProps {
  project: ProjectItem;
}

function getMotifIcon(motif: ProjectVisualMotif) {
  switch (motif) {
    case 'sentinel':
      return ShieldAlert;
    case 'sniffer':
      return Activity;
    case 'phisguard':
      return ShieldCheck;
    case 'unphish':
      return GlobeLock;
    case 'pingoo':
      return Compass;
    case 'codes':
      return Code2;
    case 'portfolio':
    default:
      return FolderGit2;
  }
}

function getMotifTint(motif: ProjectVisualMotif): string {
  switch (motif) {
    case 'sentinel':
      return 'from-[#1A73E8]/14 via-[#1A73E8]/4 to-transparent dark:from-[#38BDF8]/16 dark:via-[#38BDF8]/5';
    case 'sniffer':
      return 'from-emerald-600/12 via-emerald-500/4 to-transparent dark:from-emerald-400/14 dark:via-emerald-400/4';
    case 'phisguard':
    case 'unphish':
      return 'from-sky-600/12 via-indigo-500/5 to-transparent dark:from-sky-400/15 dark:via-indigo-400/5';
    case 'pingoo':
      return 'from-amber-600/12 via-amber-500/4 to-transparent dark:from-amber-400/12 dark:via-amber-400/4';
    case 'codes':
    case 'portfolio':
    default:
      return 'from-slate-500/12 via-slate-400/4 to-transparent dark:from-slate-400/12 dark:via-slate-500/4';
  }
}

export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = getMotifIcon(project.visualMotif);
  const gradientTint = getMotifTint(project.visualMotif);

  if (project.screenshotUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/[0.06] bg-slate-100 dark:bg-[#0B0F14]">
        <img
          src={project.screenshotUrl}
          alt={`${project.title} preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/[0.06] bg-[#F1F5F9] dark:bg-[#0B0F14]"
    >
      {/* Subtle architectural gradient + grid */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradientTint} transition-transform duration-300 ease-out group-hover:scale-[1.04]`}
      />
      <div className="absolute inset-0 bg-subtle-grid opacity-70 dark:opacity-50" />

      {/* Minimal geometric SVG frame */}
      <svg
        className="absolute inset-0 h-full w-full text-slate-400/25 dark:text-slate-500/20 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        viewBox="0 0 320 180"
        fill="none"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="132" x2="320" y2="132" stroke="currentColor" strokeWidth="1" />
        <line x1="72" y1="0" x2="72" y2="180" stroke="currentColor" strokeWidth="1" />
        <circle cx="248" cy="64" r="42" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Center icon + subtle repo identifier */}
      <div className="relative flex h-full w-full flex-col justify-between p-4 transition-transform duration-300 ease-out group-hover:scale-[1.04]">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
          <span>@{project.ownerAccount}</span>
          <span>{project.technologies[0] ?? 'Project'}</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/80 dark:border-white/[0.12] bg-white/90 dark:bg-[#11161D]/90 text-[#1A73E8] dark:text-[#38BDF8] shadow-xs">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] truncate">
              {project.title}
            </p>
            <p className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] truncate">
              {project.category}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectItem, ProjectStatus } from '../types/portfolio';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

function getStatusClasses(status: ProjectStatus): string {
  switch (status) {
    case 'Completed':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'In Progress':
      return 'text-[#1A73E8] dark:text-[#38BDF8]';
    case 'Experimental':
    default:
      return 'text-amber-700 dark:text-amber-400';
  }
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onInspect,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1A73E8]/40 dark:hover:border-[#38BDF8]/40 hover:shadow-md dark:hover:shadow-none"
    >
      <div>
        <ProjectThumbnail project={project} />

        {/* Unboxed Metadata */}
        <div className="mt-4 flex items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[#475569] dark:text-[#94A3B8] truncate">
            {project.category}
          </span>
          <span
            className={`font-mono font-medium shrink-0 ${getStatusClasses(
              project.status,
            )}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9] leading-snug transition-colors group-hover:text-[#1A73E8] dark:group-hover:text-[#38BDF8]">
          {project.title}
        </h3>

        <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
        <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8] truncate">
          {project.technologies.join(' · ')}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] hover:text-[#1A73E8] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8] rounded"
          >
            <Info className="h-3.5 w-3.5 text-[#1A73E8] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>Details</span>
          </button>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8] rounded"
          >
            <span>GitHub</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

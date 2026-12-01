import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#11161D] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                  <span className="font-mono text-[#1A73E8] dark:text-[#38BDF8]">
                    {project.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.ownerLabel}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#0B0F14] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                  Overview
                </h4>
                <p className="mt-2 text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="border-t border-slate-200 dark:border-white/[0.08] pt-5">
                <h4 className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                  Verified Repository Notes
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.verifiedDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                    >
                      <span className="font-mono text-xs text-[#1A73E8] dark:text-[#38BDF8] mt-0.5">
                        /
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 dark:border-white/[0.08] pt-5">
                <h4 className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                  Scope Assessment
                </h4>
                <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                  {project.scopeNote}
                </p>
              </div>

              <div className="border-t border-slate-200 dark:border-white/[0.08] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                  {project.technologies.join(' · ')}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1A73E8] dark:bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B0F14] transition-colors hover:bg-[#1557B0] dark:hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
                >
                  <span>Open on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

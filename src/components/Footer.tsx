import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#0D1219] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
            {PROFILE.roleLabel} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#475569] dark:text-[#94A3B8]">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#0F172A] dark:hover:text-[#F1F5F9] transition-colors"
          >
            {PROFILE.email}
          </a>

          <a
            href="https://github.com/rahuls-cave"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#1A73E8] dark:text-[#38BDF8] hover:underline underline-offset-4"
          >
            <span>Personal (@rahuls-cave)</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href="https://github.com/rcryptx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#1A73E8] dark:text-[#38BDF8] hover:underline underline-offset-4"
          >
            <span>Security (@rcryptx)</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>

          <span className="font-mono tabular-nums">© {currentYear}</span>
        </div>
      </div>
    </footer>
  );
};

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { RESEARCH_ITEMS } from '../data/research';
import { ResearchStage } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const STAGES: ('All' | ResearchStage)[] = [
  'All',
  'Completed',
  'Ongoing Experiments',
  'Exploring Next',
];

function getStageTextColor(stage: ResearchStage): string {
  switch (stage) {
    case 'Completed':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'Ongoing Experiments':
      return 'text-[#1A73E8] dark:text-[#38BDF8]';
    case 'Exploring Next':
    default:
      return 'text-amber-700 dark:text-amber-400';
  }
}

export const Research: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<'All' | ResearchStage>(
    'All',
  );

  const visibleItems = useMemo(() => {
    if (selectedStage === 'All') return RESEARCH_ITEMS;
    return RESEARCH_ITEMS.filter((item) => item.stage === selectedStage);
  }, [selectedStage]);

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-b border-slate-200/80 dark:border-white/[0.08] bg-[#F8FAFC] dark:bg-[#0B0F14] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <SectionHeader
              index="04"
              id="research-heading"
              title="Research & Learning"
              subtitle="An honest distinction between completed technical exercises, active experiments, and areas I am exploring next."
            />
          </div>

          <div
            role="group"
            aria-label="Filter research by stage"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-1 self-start lg:mb-12"
          >
            {STAGES.map((stage) => {
              const isSelected = selectedStage === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setSelectedStage(stage)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8] ${
                    isSelected
                      ? 'bg-[#1A73E8] dark:bg-[#1E293B] text-white dark:text-[#38BDF8]'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-mono text-[#475569] dark:text-[#94A3B8]">
                  {item.domain}
                </span>
                <span
                  className={`font-mono font-medium ${getStageTextColor(
                    item.stage,
                  )}`}
                >
                  {item.stage}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {item.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-100 dark:border-white/[0.06] pt-4">
                {item.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-[#1A73E8] dark:text-[#38BDF8] mt-0.5"
                    >
                      /
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

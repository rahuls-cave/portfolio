import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/skills';
import { SkillCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>(
    'All',
  );

  const categories: ('All' | SkillCategory)[] = [
    'All',
    ...SKILL_GROUPS.map((g) => g.category),
  ];

  const visibleGroups =
    selectedCategory === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200/80 dark:border-white/[0.08] bg-[#F8FAFC] dark:bg-[#0B0F14] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <SectionHeader
              index="02"
              id="skills-heading"
              title="Skills & Technologies"
              subtitle="Languages, security concepts, and development tools verified from my active repositories and coursework."
            />
          </div>

          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-1 self-start lg:mb-12"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8] ${
                    isSelected
                      ? 'bg-[#1A73E8] dark:bg-[#1E293B] text-white dark:text-[#38BDF8]'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-6 sm:p-7"
            >
              <div className="border-b border-slate-200 dark:border-white/[0.08] pb-4">
                <h3 className="font-display text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {group.category}
                </h3>
                <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
                  {group.description}
                </p>
              </div>

              <ul className="mt-5 divide-y divide-slate-100 dark:divide-white/[0.06]">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] whitespace-nowrap">
                      {item.name}
                    </span>
                    <span className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] sm:text-right">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#0D1219] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          id="about-heading"
          title="About Me"
          subtitle="Combining computer science foundations with hands-on software development and security experimentation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4 border-t border-slate-200 dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                  Degree Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                  {PROFILE.education}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                  Approach
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                  Practical experimentation &amp; open-source building
                </p>
              </div>
            </div>
          </motion.div>

          {/* Areas of Interest (Clean unboxed editorial grid) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-[#F8FAFC] dark:bg-[#11161D] p-6 sm:p-7"
          >
            <h3 className="font-display text-base font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              Areas of Interest
            </h3>
            <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8]">
              Domains I continuously study and build around.
            </p>

            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-200 dark:border-white/[0.08] pt-5">
              {PROFILE.interests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-baseline gap-2.5 text-sm text-[#0F172A] dark:text-[#E2E8F0]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#1A73E8] dark:text-[#38BDF8]"
                  >
                    /
                  </span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

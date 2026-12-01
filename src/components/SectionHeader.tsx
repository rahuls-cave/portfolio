import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle: string;
  id?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  title,
  subtitle,
  id,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="mb-10 md:mb-12 max-w-2xl"
    >
      <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#1A73E8] dark:text-[#38BDF8] mb-2.5">
        <span>{index}</span>
        <span
          className="h-px w-6 bg-[#1A73E8]/35 dark:bg-[#38BDF8]/35"
          aria-hidden="true"
        />
      </div>
      <h2
        id={id}
        className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] [text-wrap:balance]"
      >
        {title}
      </h2>
      <p className="mt-2.5 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
};

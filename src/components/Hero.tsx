import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Shield, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/[0.08] bg-[#F8FAFC] dark:bg-[#0B0F14] transition-colors duration-200"
    >
      {/* Subtle non-neon ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 h-96 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(26,115,232,0.08),transparent_80%)] dark:bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(56,189,248,0.09),transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-50 dark:opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] mb-5"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                {PROFILE.name}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-white/20">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#1A73E8] dark:text-[#38BDF8]">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.roleLabel}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-white/20">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-xs">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2rem,4.1vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-[#0F172A] dark:text-[#F1F5F9] [text-wrap:balance]"
            >
              {PROFILE.heroHeading}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base sm:text-[17px] text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-2xl"
            >
              {PROFILE.heroSubheading}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1A73E8] dark:bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#0B0F14] transition-all duration-150 hover:bg-[#1557B0] dark:hover:bg-[#7DD3FC] hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#0B0F14]"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#11161D] px-5 py-2.5 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] transition-all duration-150 hover:border-slate-300 dark:hover:border-white/25 hover:bg-slate-50 dark:hover:bg-[#171E27] hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
              >
                <span>Contact Me</span>
              </a>

              <a
                href={PROFILE.githubAccounts[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#1A73E8] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8] rounded-lg"
              >
                <span>GitHub (@rahuls-cave)</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Personal Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="group relative w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#11161D] min-h-[340px] sm:min-h-[390px] lg:min-h-[410px] shadow-sm dark:shadow-none">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Rahul Mishra"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 dark:bg-[#11161D] p-8 text-center">
                  <User
                    className="h-12 w-12 text-[#1A73E8] dark:text-[#38BDF8] mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-display text-base font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
                    {PROFILE.education}
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-slate-200">
                    {PROFILE.education} · {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Factual Identity Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-200 dark:border-white/[0.08] pt-6 gap-6">
          <div>
            <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
              Education
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9]">
              {PROFILE.education}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
              Location
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9]">
              {PROFILE.location}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
              Personal GitHub
            </p>
            <a
              href="https://github.com/rahuls-cave"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-[#1A73E8] dark:text-[#38BDF8] hover:underline underline-offset-4"
            >
              <span>github.com/rahuls-cave</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div>
            <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
              Security Projects GitHub
            </p>
            <a
              href="https://github.com/rcryptx"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-[#1A73E8] dark:text-[#38BDF8] hover:underline underline-offset-4"
            >
              <span>github.com/rcryptx</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

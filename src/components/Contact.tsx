import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setValidationError('Clipboard access is unavailable in this browser.');
    }
  };

  const buildFormattedBody = () => {
    const cleanName = senderName.trim() || 'Portfolio Visitor';
    return `Hi Rahul,\n\n${message.trim()}\n\n— ${cleanName}`;
  };

  const handleOpenMailClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setValidationError('Please enter both a subject and a message.');
      return;
    }
    setValidationError(null);
    const mailtoUrl = `mailto:${encodeURIComponent(
      PROFILE.email,
    )}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(
      buildFormattedBody(),
    )}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    if (!subject.trim() || !message.trim()) {
      setValidationError('Please enter both a subject and a message to copy.');
      return;
    }
    setValidationError(null);
    const fullText = `To: ${PROFILE.email}\nSubject: ${subject.trim()}\n\n${buildFormattedBody()}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setValidationError('Clipboard access is unavailable in this browser.');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F8FAFC] dark:bg-[#0B0F14] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          id="contact-heading"
          title="Contact"
          subtitle="Reach out directly by email or explore my repositories across both GitHub profiles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-6">
              <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                Public Contact Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block font-display text-base font-semibold text-[#0F172A] dark:text-[#F1F5F9] hover:text-[#1A73E8] dark:hover:text-[#38BDF8] transition-colors break-all"
              >
                {PROFILE.email}
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1A73E8] dark:bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B0F14] transition-colors hover:bg-[#1557B0] dark:hover:bg-[#7DD3FC] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#0B0F14] px-3.5 py-2 text-xs font-medium text-[#0F172A] dark:text-[#F1F5F9] hover:border-slate-300 dark:hover:border-white/25 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#475569] dark:text-[#94A3B8]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-6">
              <p className="font-mono text-xs text-[#475569] dark:text-[#94A3B8] mb-4">
                Separate GitHub Identities
              </p>
              <ul className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                {PROFILE.githubAccounts.map((account) => (
                  <li
                    key={account.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                        {account.label}
                      </p>
                      <p className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                        @{account.username}
                      </p>
                    </div>
                    <a
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] dark:text-[#38BDF8] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Functional Mailto Composer */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11161D] p-6 sm:p-8">
            <div className="border-b border-slate-200 dark:border-white/[0.08] pb-4 mb-6">
              <h3 className="font-display text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                Draft a Message
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
                Opens directly in your default email application or copies a ready-to-send
                note to your clipboard.
              </p>
            </div>

            <form onSubmit={handleOpenMailClient} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-[#475569] dark:text-[#94A3B8] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full min-h-[44px] rounded-lg border border-slate-200 dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#0B0F14] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/50 focus:border-[#1A73E8] dark:focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#1A73E8] dark:focus:ring-[#38BDF8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono text-[#475569] dark:text-[#94A3B8] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project or collaboration inquiry"
                    className="w-full min-h-[44px] rounded-lg border border-slate-200 dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#0B0F14] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/50 focus:border-[#1A73E8] dark:focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#1A73E8] dark:focus:ring-[#38BDF8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-[#475569] dark:text-[#94A3B8] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-lg border border-slate-200 dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#0B0F14] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/50 focus:border-[#1A73E8] dark:focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#1A73E8] dark:focus:ring-[#38BDF8]"
                />
              </div>

              {validationError && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                  {validationError}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1A73E8] dark:bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#0B0F14] transition-colors hover:bg-[#1557B0] dark:hover:bg-[#7DD3FC] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Mail Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#0B0F14] px-4 py-2.5 text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] hover:border-slate-300 dark:hover:border-white/25 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8]"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#475569] dark:text-[#94A3B8]" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

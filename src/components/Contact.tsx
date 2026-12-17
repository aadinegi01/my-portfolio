import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Send, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { buildMailtoUrl, validateContactForm } from '../utils/portfolioLogic';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [composerOpen, setComposerOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setMailtoFallback(null);

    const validation = validateContactForm({ name, email, subject, message });
    if (!validation.valid) {
      setErrors(validation.errors as Record<string, string>);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      };

      if (data.delivered) {
        setStatusMessage(data.message || 'Your message has been sent to Aaditya.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        const mailto = buildMailtoUrl(portfolioData.profile.email, {
          name,
          email,
          subject,
          message,
        });
        setMailtoFallback(mailto);
        setStatusMessage(
          data.message ||
            'Direct relay is not active — click below to open this pre-filled message in your email app.',
        );
      }
    } catch {
      const mailto = buildMailtoUrl(portfolioData.profile.email, {
        name,
        email,
        subject,
        message,
      });
      setMailtoFallback(mailto);
      setStatusMessage('Click below to send directly via your email client.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#EFE7DA] border-b border-[#0F3F2B]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Editorial Statement */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#0F3F2B]/65">
              <span className="text-[#E83B2B] font-medium">07</span> · Get In Touch
            </p>

            <h2 className="font-editorial font-semibold text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-[#0F3F2B] text-balance">
              Let&apos;s Build{' '}
              <span className="block">Something</span>{' '}
              <span className="relative inline-block italic font-medium text-[#E83B2B]">
                Meaningful.
              </span>
            </h2>

            <p className="text-base sm:text-[17px] leading-[1.7] text-[#0F3F2B]/80 max-w-xl">
              {portfolioData.contact.supportingText}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setComposerOpen((prev) => !prev)}
                aria-expanded={composerOpen}
                className="inline-flex items-center justify-center gap-2.5 bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-7 py-4 text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{composerOpen ? 'Close Message Form' : "Let's Connect"}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="inline-flex items-center gap-2 border border-[#0F3F2B]/25 hover:border-[#E83B2B] text-[#0F3F2B] hover:text-[#E83B2B] px-6 py-4 text-xs font-semibold tracking-[0.08em] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E83B2B]" aria-hidden="true" />
                <span>{portfolioData.profile.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Publication Contact Dossier */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#0F3F2B]/15 pt-8 lg:pt-0 lg:pl-10 space-y-6"
          >
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                Based In
              </p>
              <p className="text-sm font-medium text-[#0F3F2B] mt-1">
                {portfolioData.profile.location}
              </p>
            </div>

            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55 mb-2">
                Connect Directly
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={portfolioData.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0F3F2B]/20 hover:border-[#E83B2B] px-3.5 py-2 text-xs font-medium text-[#0F3F2B] hover:text-[#E83B2B] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={portfolioData.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0F3F2B]/20 hover:border-[#E83B2B] px-3.5 py-2 text-xs font-medium text-[#0F3F2B] hover:text-[#E83B2B] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Expandable Interactive Let's Connect Message Panel */}
        {composerOpen && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <motion.form
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              onSubmit={handleSubmit}
              className="lg:col-span-8 border border-[#0F3F2B]/20 bg-[#F6F0E6] p-6 sm:p-10 space-y-6"
              noValidate
            >
              <div className="flex items-center justify-between border-b border-[#0F3F2B]/15 pb-4">
                <div>
                  <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#E83B2B]">
                    Direct Message
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F3F2B] mt-0.5">
                    Send a Note to {portfolioData.profile.fullName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  aria-label="Close contact form"
                  className="w-9 h-9 border border-[#0F3F2B]/20 hover:border-[#E83B2B] text-[#0F3F2B] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#0F3F2B]/70 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Sharma"
                    className="w-full border border-[#0F3F2B]/25 bg-[#EFE7DA] px-4 py-3 text-sm text-[#0F3F2B] placeholder:text-[#0F3F2B]/40 focus:border-[#E83B2B] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#E83B2B] mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#0F3F2B]/70 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#0F3F2B]/25 bg-[#EFE7DA] px-4 py-3 text-sm text-[#0F3F2B] placeholder:text-[#0F3F2B]/40 focus:border-[#E83B2B] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#E83B2B] mt-1.5">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#0F3F2B]/70 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI/ML Collaboration or Inquiry"
                  className="w-full border border-[#0F3F2B]/25 bg-[#EFE7DA] px-4 py-3 text-sm text-[#0F3F2B] placeholder:text-[#0F3F2B]/40 focus:border-[#E83B2B] focus:outline-none"
                />
                {errors.subject && (
                  <p className="text-xs text-[#E83B2B] mt-1.5">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#0F3F2B]/70 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your idea, collaboration details, or message..."
                  className="w-full border border-[#0F3F2B]/25 bg-[#EFE7DA] px-4 py-3 text-sm text-[#0F3F2B] placeholder:text-[#0F3F2B]/40 focus:border-[#E83B2B] focus:outline-none"
                />
                {errors.message && (
                  <p className="text-xs text-[#E83B2B] mt-1.5">{errors.message}</p>
                )}
              </div>

              {statusMessage && (
                <div className="border border-[#0F3F2B]/20 bg-[#EFE7DA] p-4 space-y-2">
                  <p className="text-sm text-[#0F3F2B]">{statusMessage}</p>
                  {mailtoFallback && (
                    <a
                      href={mailtoFallback}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#E83B2B] underline underline-offset-4"
                    >
                      <span>Open Pre-filled Email Draft</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#0F3F2B] hover:bg-[#E83B2B] disabled:opacity-60 text-[#EFE7DA] px-6 py-3 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </motion.form>

            {/* Editorial Companion Card */}
            <div className="lg:col-span-4 bg-[#0F3F2B] text-[#EFE7DA] p-7 sm:p-8 space-y-6">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E83B2B]">
                  Editorial Note
                </p>
                <p className="font-editorial italic text-2xl leading-snug mt-2">
                  “I am not just preparing for the future of AI. I am preparing to build it.”
                </p>
              </div>

              <div className="border-t border-[#EFE7DA]/15 pt-5 space-y-4 text-xs">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#EFE7DA]/55">
                    Academic Track
                  </p>
                  <p className="text-[#EFE7DA] mt-1">{portfolioData.profile.course}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#EFE7DA]/55">
                    Institution
                  </p>
                  <p className="text-[#EFE7DA]/85 mt-1">{portfolioData.profile.institution}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#EFE7DA]/55">
                    Identity &amp; Vision
                  </p>
                  <p className="font-editorial text-lg text-[#EFE7DA] mt-0.5">
                    {portfolioData.profile.academicYear}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

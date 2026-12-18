import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, Send, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { buildMailtoUrl, validateContactForm } from '../utils/portfolioLogic';
import { SuperheroLandingSVG } from './CharacterChoreography';
import { CloudLayer, FloatingCloudPuff } from './SkyAtmosphere';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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
      className="scroll-mt-24 relative bg-gradient-to-b from-[#0B2239] via-[#0E2F49] to-[#081A2C] text-[#FFFFFF] overflow-hidden"
    >
      {/* Smooth Horizon Transition Top Edge (Milestones Sky Blue into Deep Ocean Horizon) */}
      <div
        aria-hidden="true"
        className="h-16 sm:h-20 w-full bg-gradient-to-b from-[#BFE6FA] via-[#247BA0] to-[#0B2239]"
      />

      {/* Ambient Night Cloud Layers */}
      <FloatingCloudPuff
        variant="night"
        className="absolute top-24 right-[-60px] w-[420px] opacity-55 animate-cloud-reverse"
      />
      <CloudLayer
        variant="night"
        className="absolute top-24 inset-x-0 h-[150px] opacity-45 [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_75%,transparent)]"
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Side: "Let's build something." Headline + Action */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#87CEEB]">
              Get In Touch
            </p>

            <h2 className="font-display font-extrabold text-[clamp(3rem,6.8vw,5.6rem)] leading-[0.94] tracking-[-0.04em] text-[#FFFFFF] text-balance">
              Let&apos;s build
              <span className="block">
                something<span className="text-[#87CEEB]">.</span>
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#EAF7FF]/85 leading-relaxed max-w-lg">
              {portfolioData.contact.supportingText}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setComposerOpen((prev) => !prev)}
                aria-expanded={composerOpen}
                className="inline-flex items-center gap-2 rounded-full bg-[#87CEEB] hover:bg-[#FFFFFF] text-[#0B2239] px-6 py-3 text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap shadow-[0_10px_30px_rgba(135,206,235,0.35)]"
              >
                <span>{composerOpen ? 'Close Message Form' : "Let's Connect"}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#87CEEB]/35 hover:border-[#87CEEB] px-5 py-3 text-xs font-medium text-[#FFFFFF] hover:text-[#87CEEB] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#87CEEB]" aria-hidden="true" />
                <span>{portfolioData.profile.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side: Iconic 3-Point Superhero Landing Character + Glowing Sky Blue Ground Impact Ring */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -28, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            className="lg:col-span-5 flex flex-col items-center justify-center pt-4"
          >
            <SuperheroLandingSVG className="w-[260px] sm:w-[310px] h-auto drop-shadow-[0_24px_50px_rgba(135,206,235,0.28)]" />
          </motion.div>
        </div>

        {/* Expandable Interactive Contact Composer */}
        {composerOpen && (
          <motion.form
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            onSubmit={handleSubmit}
            className="mt-12 rounded-3xl border border-[#87CEEB]/30 bg-[#FFFFFF]/[0.06] backdrop-blur-md p-6 sm:p-10 space-y-6 max-w-3xl shadow-[0_20px_50px_rgba(135,206,235,0.12)]"
            noValidate
          >
            <div className="flex items-center justify-between border-b border-[#87CEEB]/20 pb-4">
              <div>
                <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#87CEEB]">
                  Direct Message
                </p>
                <h3 className="font-display font-bold text-2xl text-[#FFFFFF] mt-0.5">
                  Send a Note to {portfolioData.profile.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                aria-label="Close contact form"
                className="w-9 h-9 rounded-full border border-[#87CEEB]/30 hover:border-[#87CEEB] hover:text-[#87CEEB] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EAF7FF]/80 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Sharma"
                  className="w-full rounded-xl border border-[#87CEEB]/30 bg-[#091D30] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#EAF7FF]/40 focus:border-[#87CEEB] focus:outline-none"
                />
                {errors.name && (
                  <p className="text-xs text-[#87CEEB] mt-1.5 font-medium">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EAF7FF]/80 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#87CEEB]/30 bg-[#091D30] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#EAF7FF]/40 focus:border-[#87CEEB] focus:outline-none"
                />
                {errors.email && (
                  <p className="text-xs text-[#87CEEB] mt-1.5 font-medium">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EAF7FF]/80 mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="AI/ML Collaboration or Inquiry"
                className="w-full rounded-xl border border-[#87CEEB]/30 bg-[#091D30] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#EAF7FF]/40 focus:border-[#87CEEB] focus:outline-none"
              />
              {errors.subject && (
                <p className="text-xs text-[#87CEEB] mt-1.5 font-medium">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EAF7FF]/80 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your idea, collaboration details, or message..."
                className="w-full rounded-xl border border-[#87CEEB]/30 bg-[#091D30] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#EAF7FF]/40 focus:border-[#87CEEB] focus:outline-none"
              />
              {errors.message && (
                <p className="text-xs text-[#87CEEB] mt-1.5 font-medium">{errors.message}</p>
              )}
            </div>

            {statusMessage && (
              <div className="rounded-xl border border-[#87CEEB]/30 bg-[#091D30] p-4 space-y-2">
                <p className="text-sm text-[#FFFFFF]">{statusMessage}</p>
                {mailtoFallback && (
                  <a
                    href={mailtoFallback}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#87CEEB] underline underline-offset-4"
                  >
                    <span>Open Pre-filled Email Draft</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#87CEEB] hover:bg-[#FFFFFF] disabled:opacity-60 text-[#0B2239] px-6 py-3 text-xs font-bold tracking-wide transition-colors cursor-pointer shadow-[0_8px_24px_rgba(135,206,235,0.3)]"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}

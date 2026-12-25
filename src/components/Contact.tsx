import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Check, Copy } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const emailAddress = 'yousra.elkelany@icloud.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section
      id="contact"
      className="py-20 ml-grid-midnight text-[var(--ml-cloud)] relative overflow-hidden"
    >
      {/* Subtle Midnight Lavender ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[10%] w-80 h-80 rounded-full bg-[var(--ml-plum)]/55 blur-[110px]"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left: Invitation & Links */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ml-cloud)] leading-tight">
                Let’s Build Better Software Together.
              </h2>

              <p className="text-sm sm:text-base text-[var(--ml-soft)]/85 leading-relaxed">
                I’m always interested in learning, solving meaningful problems, collaborating with
                talented teams, and exploring new opportunities in software engineering and quality.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--ml-plum)]/40 border border-[var(--ml-muted)]/35">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[var(--ml-plum)] text-[var(--ml-soft)] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--ml-soft)]/75">
                        Email
                      </p>
                      <a
                        href={`mailto:${emailAddress}`}
                        className="text-sm font-semibold text-[var(--ml-cloud)] hover:text-[var(--ml-soft)] truncate block"
                      >
                        {emailAddress}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg bg-[var(--ml-midnight)] border border-[var(--ml-muted)]/40 text-[var(--ml-soft)] hover:border-[var(--ml-soft)] transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://www.linkedin.com/in/yousra-mohamed-201a48287"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[var(--ml-plum)]/40 border border-[var(--ml-muted)]/35 hover:border-[var(--ml-soft)] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[var(--ml-plum)] text-[var(--ml-soft)] flex items-center justify-center shrink-0">
                      <LinkedInIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--ml-soft)]/75">
                        LinkedIn
                      </p>
                      <p className="text-xs font-semibold text-[var(--ml-cloud)]">
                        yousra-mohamed
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://github.com/yousrakilany"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[var(--ml-plum)]/40 border border-[var(--ml-muted)]/35 hover:border-[var(--ml-soft)] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[var(--ml-plum)] text-[var(--ml-soft)] flex items-center justify-center shrink-0">
                      <GitHubIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--ml-soft)]/75">
                        GitHub
                      </p>
                      <p className="text-xs font-semibold text-[var(--ml-cloud)]">
                        @yousrakilany
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-[var(--ml-cloud)] text-[var(--ml-midnight)] p-6 sm:p-7 space-y-4 border border-[var(--ml-soft)]/50 shadow-[0_20px_50px_-20px_rgba(10,8,18,0.65)]"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--ml-plum)] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[var(--ml-soft)]/70 text-sm text-[var(--ml-midnight)] placeholder:text-[var(--ml-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ml-muted)]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--ml-plum)] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[var(--ml-soft)]/70 text-sm text-[var(--ml-midnight)] placeholder:text-[var(--ml-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ml-muted)]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--ml-plum)] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your team, project, or opportunity..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[var(--ml-soft)]/70 text-sm text-[var(--ml-midnight)] placeholder:text-[var(--ml-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ml-muted)]/40 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--ml-midnight)] text-[var(--ml-cloud)] text-sm font-semibold hover:bg-[var(--ml-plum)] transition-colors cursor-pointer"
                >
                  {sent ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--ml-soft)]" />
                      Message Recorded (Demo Placeholder)
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

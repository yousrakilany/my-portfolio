import React, { useState } from 'react';
import { Mail, Check, Copy } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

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

      <div className="max-w-3xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal>
          <div className="space-y-7 text-center">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ml-cloud)] leading-tight">
                Let’s Build Better Software Together.
              </h2>

              <p className="text-sm sm:text-base text-[var(--ml-soft)]/85 leading-relaxed max-w-2xl mx-auto">
                I’m always interested in learning, solving meaningful problems, collaborating with
                talented teams, and exploring new opportunities in software engineering and quality.
              </p>
            </div>

            <div className="space-y-3 text-left max-w-xl mx-auto">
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

              <div className="grid sm:grid-cols-2 gap-3">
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
        </Reveal>
      </div>
    </section>
  );
};

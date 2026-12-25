import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  GitBranch,
  Terminal,
  Braces,
  Workflow,
  FlaskConical,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-24 lg:pt-38 lg:pb-28 overflow-hidden ml-grid-midnight text-[var(--ml-cloud)]"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] w-[460px] h-[460px] rounded-full bg-[var(--ml-plum)]/65 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[4%] w-[340px] h-[340px] rounded-full bg-[var(--ml-muted)]/20 blur-[110px]"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[var(--ml-plum)]/60 border border-[var(--ml-muted)]/40 text-xs font-mono text-[var(--ml-soft)]"
            >
              <Terminal className="w-3.5 h-3.5 text-[var(--ml-soft)]" />
              <span>Yousra Mohamed Saed</span>
              <span className="text-[var(--ml-muted)]">•</span>
              <span className="text-[var(--ml-cloud)]">3+ Years Experience</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-2"
            >
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.15rem] font-bold tracking-tight leading-[1.08] text-[var(--ml-cloud)]">
                Where Technical Thinking Meets{' '}
                <span className="bg-gradient-to-r from-[var(--ml-soft)] to-[var(--ml-cloud)] bg-clip-text text-transparent">
                  Business Understanding.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-sm sm:text-base font-mono text-[var(--ml-soft)] tracking-wide"
            >
              Software Test Engineer &nbsp;|&nbsp; QA &amp; Product Collaboration
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-sm sm:text-base text-[var(--ml-soft)]/85 leading-relaxed max-w-xl"
            >
              Software Test Engineer with 3+ years of experience in manual and API testing, UI
              automation, and product collaboration. I bridge business requirements and technical
              implementation to deliver reliable software solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <button
                onClick={() => scrollTo('journey')}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--ml-soft)] text-[var(--ml-midnight)] text-sm font-semibold hover:bg-[var(--ml-cloud)] transition-colors shadow-[0_10px_25px_-10px_rgba(183,169,209,0.5)] cursor-pointer"
              >
                Explore My Journey
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--ml-plum)] text-[var(--ml-cloud)] border border-[var(--ml-muted)]/50 text-sm font-semibold hover:bg-[var(--ml-muted)]/40 transition-colors cursor-pointer"
              >
                View My Projects
              </button>

              <a
                href={`${import.meta.env.BASE_URL}Yousra-Mohamed-Saed-CV.pdf`}
                download="Yousra-Mohamed-Saed-CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-transparent text-[var(--ml-soft)] border border-[var(--ml-muted)]/40 text-sm font-medium hover:border-[var(--ml-soft)] hover:text-[var(--ml-cloud)] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex items-center gap-3 pt-2"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--ml-muted)]">
                Connect
              </span>
              <div className="h-px w-6 bg-[var(--ml-plum)]" />
              <a
                href="https://www.linkedin.com/in/yousra-mohamed-201a48287"
                target="_blank"
                rel="noreferrer"
                aria-label="Yousra Mohamed Saed on LinkedIn"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[var(--ml-plum)]/45 border border-[var(--ml-muted)]/35 text-xs font-medium text-[var(--ml-soft)] hover:border-[var(--ml-soft)] hover:text-[var(--ml-cloud)] transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[var(--ml-soft)]" />
                LinkedIn
              </a>
              <a
                href="https://github.com/yousrakilany"
                target="_blank"
                rel="noreferrer"
                aria-label="Yousra Mohamed Saed on GitHub"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[var(--ml-plum)]/45 border border-[var(--ml-muted)]/35 text-xs font-medium text-[var(--ml-soft)] hover:border-[var(--ml-soft)] hover:text-[var(--ml-cloud)] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5 text-[var(--ml-soft)]" />
                GitHub
              </a>
            </motion.div>
          </div>

          {/* Right Column: Floating Technology-Inspired QA Architecture */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative w-full max-w-[400px]"
            >
              {/* Floating tech shape top-left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-5 -left-4 z-20 px-3 py-2 rounded-lg bg-[var(--ml-plum)] border border-[var(--ml-muted)]/45 shadow-lg items-center gap-2"
              >
                <Braces className="w-3.5 h-3.5 text-[var(--ml-soft)]" />
                <span className="text-[11px] font-mono text-[var(--ml-cloud)]">
                  REST Assured • SQL
                </span>
              </motion.div>

              {/* Floating tech shape top-right */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="hidden sm:flex absolute -top-4 -right-5 z-20 px-3 py-2 rounded-lg bg-[var(--ml-plum)] border border-[var(--ml-muted)]/45 shadow-lg items-center gap-2"
              >
                <Workflow className="w-3.5 h-3.5 text-[var(--ml-soft)]" />
                <span className="text-[11px] font-mono text-[var(--ml-cloud)]">
                  Selenium • Java
                </span>
              </motion.div>

              {/* Floating tech shape bottom-left */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="hidden sm:flex absolute -bottom-5 -left-5 z-20 px-3 py-2 rounded-lg bg-[var(--ml-plum)] border border-[var(--ml-muted)]/45 shadow-lg items-center gap-2"
              >
                <FlaskConical className="w-3.5 h-3.5 text-[var(--ml-soft)]" />
                <span className="text-[11px] font-mono text-[var(--ml-cloud)]">
                  Postman • API Testing
                </span>
              </motion.div>

              {/* Main Quality System Card */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="rounded-2xl ml-card-dark p-6 space-y-5 relative z-10"
              >
                <div className="flex items-center justify-between border-b border-[var(--ml-muted)]/25 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--ml-plum)] border border-[var(--ml-muted)]/45 flex items-center justify-center text-[var(--ml-soft)]">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--ml-soft)]">
                        Yousra.QA
                      </p>
                      <p className="text-sm font-semibold text-[var(--ml-cloud)]">
                        MegaDev · Nov 2023 – Present
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--ml-midnight)] text-[var(--ml-soft)] border border-[var(--ml-muted)]/35">
                    ISTQB CTFL
                  </span>
                </div>

                {/* Real Responsibility Pillars */}
                <div className="space-y-2.5">
                  {[
                    { label: 'Requirements & Risk Analysis', tag: 'QA + BA' },
                    { label: 'API & UI Regression Automation', tag: 'Java / TestNG' },
                    { label: 'Production Smoke & Client Support', tag: 'Ownership' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between p-3 rounded-xl bg-[var(--ml-midnight)]/80 border border-[var(--ml-plum)]"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[var(--ml-soft)] shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-[var(--ml-cloud)]">
                          {item.label}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--ml-plum)]/80 text-[var(--ml-soft)]">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Architecture Nodes */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-[var(--ml-midnight)]/75 border border-[var(--ml-plum)] flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-[var(--ml-soft)] shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono text-[var(--ml-muted)]">Automation</p>
                      <p className="text-xs font-semibold text-[var(--ml-cloud)]">
                        REST Assured + Selenium
                      </p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--ml-midnight)]/75 border border-[var(--ml-plum)] flex items-center gap-2.5">
                    <GitBranch className="w-4 h-4 text-[var(--ml-soft)] shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono text-[var(--ml-muted)]">Featured</p>
                      <p className="text-xs font-semibold text-[var(--ml-cloud)]">
                        Rabeh Platform
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Subtle decorative geometric shapes behind card */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl border border-[var(--ml-muted)]/30 -z-0"
              />
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [12, 18, 12] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                aria-hidden="true"
                className="hidden sm:block absolute top-1/2 -right-7 w-14 h-14 rounded-xl border border-[var(--ml-soft)]/25 bg-[var(--ml-plum)]/20 -z-0"
              />
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                aria-hidden="true"
                className="hidden sm:block absolute top-1/3 -left-6 w-3 h-3 rounded-full bg-[var(--ml-soft)]/40 -z-0"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Smooth transition edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-[var(--ml-midnight)]/60"
      />
    </section>
  );
};

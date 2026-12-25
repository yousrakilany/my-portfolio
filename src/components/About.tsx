import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, UserCheck } from 'lucide-react';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { aboutStats, personalInfoCards } from '../data/profile';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[var(--ml-cloud)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Quality Starts With Understanding the Problem"
          subtitle="Sole QA ownership, technical testing depth, and cross-functional product collaboration."
          theme="light"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Profile Monogram + Personal Info */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-2xl ml-card-light p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[var(--ml-midnight)] border border-[var(--ml-plum)] flex items-center justify-center shrink-0">
                  <span className="font-display text-2xl font-bold text-[var(--ml-soft)]">
                    YM
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--ml-midnight)]">
                    Yousra Mohamed Saed
                  </h3>
                  <p className="text-sm font-medium text-[var(--ml-plum)]">
                    Software Test Engineer
                  </p>
                  <span className="inline-block mt-1 text-[11px] font-mono text-[var(--ml-muted)]">
                    QA &amp; Product Collaboration
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {personalInfoCards.map((info) => (
                  <div
                    key={info.label}
                    className="p-3 rounded-xl bg-[var(--ml-cloud)] border border-[var(--ml-soft)]/50"
                  >
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--ml-muted)]">
                      {info.label}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--ml-midnight)] mt-0.5 truncate">
                      {info.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[var(--ml-plum)] text-[var(--ml-cloud)] flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[var(--ml-soft)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[var(--ml-soft)]">
                    Education
                  </p>
                  <p className="text-sm font-semibold mt-0.5">
                    Bachelor of Computer Science
                  </p>
                  <p className="text-xs text-[var(--ml-soft)]/90 mt-1">
                    Faculty of Computers and Information — Tanta University · GPA: 3.36 (B+)
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Real Bio, Experience Highlights & Stats */}
          <div className="lg:col-span-7 space-y-5">
            <Reveal delay={0.06}>
              <div className="rounded-2xl ml-card-light p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--ml-muted)] font-semibold">
                  <UserCheck className="w-4 h-4 text-[var(--ml-plum)]" />
                  <span>About Me</span>
                </div>
                <p className="text-sm sm:text-base text-[var(--ml-midnight)]/90 leading-relaxed">
                  I’m Yousra, a Software Test Engineer at MegaDev who works across the full
                  lifecycle—from clarifying requirements with clients and engineering teams to
                  building API/UI automation and verifying production releases.
                </p>
                <p className="text-sm sm:text-base text-[var(--ml-midnight)]/90 leading-relaxed">
                  Serving as a sole tester taught me end-to-end ownership, strong communication,
                  and product thinking.{' '}
                  <strong className="font-semibold text-[var(--ml-midnight)]">
                    Quality starts with understanding the problem, not just finding bugs.
                  </strong>
                </p>
              </div>
            </Reveal>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {aboutStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="rounded-xl ml-card-light p-3.5 text-center"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold text-[var(--ml-midnight)]">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold text-[var(--ml-plum)] mt-0.5">{stat.label}</p>
                  <p className="text-[11px] text-[var(--ml-muted)] mt-0.5">{stat.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

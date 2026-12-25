import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Briefcase } from 'lucide-react';
import { journeyMilestones, experiencePillars } from '../data/journey';
import { Reveal } from './MotionPrimitives';

export const Journey: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [activePillarIndex, setActivePillarIndex] = useState<number>(0);

  const activeMilestone = journeyMilestones[activeIndex];
  const activePillar = experiencePillars[activePillarIndex];

  return (
    <section
      id="journey"
      className="py-16 bg-gradient-to-b from-[#F1ECF7] via-[#F4EFF9] to-[var(--ml-cloud)] border-y border-[var(--ml-soft)]/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        {/* 1. Interactive 2023–2026 Timeline */}
        <Reveal>
          <div className="rounded-3xl ml-card-light p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ml-midnight)]">
                  MegaDev — Software Test Engineer (Nov 2023 – Present)
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--ml-muted)]">
                Select a year to inspect milestones and achievements.
              </p>
            </div>

            {/* Horizontal Timeline Selector */}
            <div className="relative mb-8">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-1/2 left-8 right-8 h-0.5 bg-[var(--ml-soft)]/65 -translate-y-1/2"
              />

              <div
                role="tablist"
                aria-label="Professional Journey Milestones"
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10"
              >
                {journeyMilestones.map((milestone, index) => {
                  const isSelected = index === activeIndex;

                  return (
                    <button
                      key={milestone.id}
                      role="tab"
                      aria-selected={isSelected}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`relative rounded-xl p-3.5 text-left transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-[var(--ml-plum)] text-[var(--ml-cloud)] border-[var(--ml-midnight)] shadow-[0_12px_24px_-12px_rgba(57,48,77,0.55)]'
                          : 'bg-[var(--ml-cloud)] text-[var(--ml-midnight)] border-[var(--ml-soft)]/60 hover:border-[var(--ml-muted)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-lg font-bold ${
                            isSelected ? 'text-[var(--ml-cloud)]' : 'text-[var(--ml-midnight)]'
                          }`}
                        >
                          {milestone.year}
                        </span>
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            isSelected ? 'bg-[var(--ml-soft)]' : 'bg-[var(--ml-muted)]/55'
                          }`}
                        />
                      </div>
                      <p
                        className={`text-xs font-medium mt-1 truncate ${
                          isSelected ? 'text-[var(--ml-soft)]' : 'text-[var(--ml-muted)]'
                        }`}
                      >
                        {milestone.role}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Milestone Content Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl bg-[var(--ml-cloud)] border border-[var(--ml-soft)]/60 p-6 sm:p-7"
              >
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <span className="inline-block px-2.5 py-1 rounded text-xs font-mono font-semibold bg-[var(--ml-plum)] text-[var(--ml-cloud)]">
                      {activeMilestone.year} • {activeMilestone.role}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ml-midnight)]">
                      {activeMilestone.title}
                    </h3>
                    <p className="text-sm text-[var(--ml-plum)]/90 leading-relaxed">
                      {activeMilestone.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {activeMilestone.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white text-[var(--ml-plum)] border border-[var(--ml-soft)]/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-2.5 lg:border-l lg:border-[var(--ml-soft)]/60 lg:pl-6">
                    <p className="text-xs font-mono uppercase tracking-wider text-[var(--ml-muted)] mb-3 font-semibold">
                      Key Achievements &amp; Experience
                    </p>
                    {activeMilestone.achievements.map((achievement) => (
                      <div
                        key={achievement}
                        className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[var(--ml-soft)]/50"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--ml-muted)] shrink-0 mt-0.5" />
                        <span className="text-sm text-[var(--ml-midnight)]/90 leading-relaxed">
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* 2. Interactive MegaDev Responsibility Pillars */}
        <Reveal delay={0.08}>
          <div className="rounded-3xl ml-card-light p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-[var(--ml-plum)]" />
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ml-midnight)]">
                  Core Responsibilities at MegaDev
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {experiencePillars.map((pillar, idx) => {
                  const isActive = idx === activePillarIndex;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarIndex(idx)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                        isActive
                          ? 'bg-[var(--ml-midnight)] text-[var(--ml-cloud)] border-[var(--ml-midnight)]'
                          : 'bg-[var(--ml-cloud)] text-[var(--ml-plum)] border-[var(--ml-soft)]/70 hover:border-[var(--ml-muted)]'
                      }`}
                    >
                      {pillar.code}. {pillar.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[var(--ml-cloud)] border border-[var(--ml-soft)]/60 p-5 sm:p-6"
              >
                <div className="mb-4">
                  <h4 className="font-display text-lg font-bold text-[var(--ml-midnight)]">
                    {activePillar.code}. {activePillar.title}
                  </h4>
                  {activePillar.subtitle && (
                    <p className="text-xs font-mono text-[var(--ml-plum)] mt-1">
                      {activePillar.subtitle}
                    </p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activePillar.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[var(--ml-soft)]/50 text-xs sm:text-sm text-[var(--ml-midnight)]/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--ml-muted)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

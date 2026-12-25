import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  FileSearch,
  Users,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { howIThinkSteps } from '../data/profile';
import { SectionHeading } from './MotionPrimitives';

const stepIcons = [
  Search,
  FileSearch,
  Users,
  ShieldCheck,
  TrendingUp,
];

export const HowIThink: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="how-i-think" className="py-20 bg-[var(--ml-cloud)] relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          title="How I Think"
          subtitle="I believe successful software delivery requires more than testing. My approach combines business understanding, technical analysis, and collaboration."
          theme="light"
        />

        <div className="relative">
          {/* Subtle purple workflow connector on large screens */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-12 left-10 right-10 h-px bg-gradient-to-r from-[var(--ml-soft)] via-[var(--ml-muted)] to-[var(--ml-soft)] opacity-55"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            {howIThinkSteps.map((item, idx) => {
              const isActive = activeIndex === idx;
              const StepIcon = stepIcons[idx];

              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`text-left rounded-2xl p-6 transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--ml-plum)] text-[var(--ml-cloud)] border-[var(--ml-midnight)] shadow-[0_18px_36px_-16px_rgba(57,48,77,0.45)] -translate-y-0.5'
                      : 'ml-card-light text-[var(--ml-midnight)] hover:border-[var(--ml-muted)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[var(--ml-midnight)] text-[var(--ml-soft)]'
                          : 'bg-[var(--ml-soft)]/30 text-[var(--ml-plum)]'
                      }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded ${
                        isActive
                          ? 'bg-[var(--ml-midnight)]/60 text-[var(--ml-soft)]'
                          : 'bg-[var(--ml-cloud)] text-[var(--ml-muted)]'
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold flex items-center gap-1.5">
                    <span>{item.title}</span>
                    {idx < howIThinkSteps.length - 1 && (
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[var(--ml-soft)]' : 'text-[var(--ml-muted)]'
                        }`}
                      />
                    )}
                  </h3>

                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      isActive ? 'text-[var(--ml-soft)]/90' : 'text-[var(--ml-plum)]/85'
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

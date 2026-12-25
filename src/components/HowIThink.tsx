import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export const HowIThink: React.FC = () => {
  return (
    <section id="how-i-think" className="py-16 bg-[var(--ml-cloud)]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-[var(--ml-midnight)] text-[var(--ml-cloud)] p-8 sm:p-12 border border-[var(--ml-plum)] shadow-[0_20px_50px_-20px_rgba(32,25,49,0.55)] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[var(--ml-plum)]/60 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center text-center space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--ml-plum)] border border-[var(--ml-muted)]/40 flex items-center justify-center text-[var(--ml-soft)]">
              <Quote className="w-5 h-5" />
            </div>

            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--ml-soft)]">
              My Approach
            </p>

            <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-semibold leading-snug text-[var(--ml-cloud)] max-w-3xl">
              “I don’t just test what is built. I work to understand what should be built, why it
              matters, and whether it delivers the expected value.”
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

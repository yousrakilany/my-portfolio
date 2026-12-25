import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--ml-midnight)] border-t border-[var(--ml-plum)]/60 py-7 text-[var(--ml-soft)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm">
          <img
            src={`${import.meta.env.BASE_URL}yousra-qa-logo.png`}
            alt="Yousra.QA logo"
            className="w-7 h-7 rounded-md object-contain"
          />
          <span>
            <strong className="font-semibold text-[var(--ml-cloud)]">Yousra Mohamed Saed</strong>{' '}
            — Software Test Engineer
          </span>
        </div>

        {/* <p className="text-xs font-mono text-[var(--ml-muted)]">
          React • TypeScript • Tailwind CSS • Framer Motion
        </p> */}

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--ml-plum)]/65 border border-[var(--ml-muted)]/40 text-[var(--ml-cloud)] hover:border-[var(--ml-soft)] transition-colors cursor-pointer"
        >
          Back to top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};

import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 18,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const isDark = theme === 'dark';

  return (
    <Reveal className={`max-w-2xl mb-10 ${alignment}`}>
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] ${
          isDark ? 'text-[var(--ml-cloud)]' : 'text-[var(--ml-midnight)]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            isDark ? 'text-[var(--ml-soft)]/90' : 'text-[var(--ml-plum)]/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};

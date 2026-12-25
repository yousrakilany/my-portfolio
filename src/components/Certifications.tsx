import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, BookOpen, Check } from 'lucide-react';
import { credentialsData, type CredentialItem } from '../data/profile';
import { SectionHeading } from './MotionPrimitives';

const credentialIcons: Record<CredentialItem['id'], React.ReactNode> = {
  'istqb-ctfl': <Award className="w-5 h-5" />,
  'cs-degree': <GraduationCap className="w-5 h-5" />,
  'courses-workshops': <BookOpen className="w-5 h-5" />,
};

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="py-20 bg-[#ECE7F3] border-t border-[var(--ml-soft)]/45"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Credentials & Continuous Learning"
          subtitle="Computer Science foundation at Tanta University, ISTQB CTFL certification, and specialized QA courses."
          theme="light"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {credentialsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl ml-card-light p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--ml-plum)] text-[var(--ml-cloud)] flex items-center justify-center">
                    {credentialIcons[item.id]}
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider bg-[var(--ml-soft)]/30 text-[var(--ml-midnight)]">
                    {item.type}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[var(--ml-midnight)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-[var(--ml-plum)] mt-1">{item.issuer}</p>
                <p className="text-[11px] font-mono text-[var(--ml-muted)] mt-0.5">{item.period}</p>

                <p className="mt-3 text-sm text-[var(--ml-plum)]/90 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <ul className="mt-5 pt-4 border-t border-[var(--ml-soft)]/50 space-y-1.5">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-xs text-[var(--ml-midnight)]/90"
                  >
                    <Check className="w-3.5 h-3.5 text-[var(--ml-muted)] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  Webhook,
  Bot,
  Gauge,
  Database,
  GitBranch,
  Users,
} from 'lucide-react';
import { skillGroups } from '../data/skills';
import { SectionHeading } from './MotionPrimitives';

const groupIcons: Record<string, React.ReactNode> = {
  testing: <ClipboardCheck className="w-5 h-5" />,
  'api-testing': <Webhook className="w-5 h-5" />,
  'ui-automation': <Bot className="w-5 h-5" />,
  'performance-testing': <Gauge className="w-5 h-5" />,
  database: <Database className="w-5 h-5" />,
  'cicd-vcs': <GitBranch className="w-5 h-5" />,
  collaboration: <Users className="w-5 h-5" />,
};

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-20 bg-[var(--ml-plum)] text-[var(--ml-cloud)] border-y border-[var(--ml-muted)]/30"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Tools, Testing & Collaboration"
          subtitle="Manual and automated QA, API validation, SQL, CI/CD, and cross-functional product coordination."
          theme="dark"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-[var(--ml-midnight)]/65 border border-[var(--ml-soft)]/25 p-5 flex flex-col justify-between shadow-[0_14px_30px_-16px_rgba(10,8,18,0.65)]"
            >
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--ml-plum)] border border-[var(--ml-soft)]/35 text-[var(--ml-soft)] flex items-center justify-center shrink-0">
                    {groupIcons[group.id]}
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ml-cloud)]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[var(--ml-soft)]/80 mt-0.5">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--ml-plum)]/65 text-[var(--ml-soft)] border border-[var(--ml-muted)]/40 hover:border-[var(--ml-soft)] hover:text-[var(--ml-cloud)] transition-colors cursor-default"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

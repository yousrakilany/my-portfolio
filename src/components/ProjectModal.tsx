import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Briefcase,
  Target,
  AlertCircle,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Lightbulb,
  TrendingUp,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[var(--ml-midnight)]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[var(--ml-cloud)] border border-[var(--ml-soft)] shadow-2xl p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky top-0 float-right z-10 p-2 rounded-lg bg-[var(--ml-midnight)] text-[var(--ml-cloud)] hover:bg-[var(--ml-plum)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="pr-10">
              <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider bg-[var(--ml-midnight)] text-[var(--ml-soft)]">
                {project.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[var(--ml-midnight)]"
              >
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--ml-plum)] font-medium mt-1">
                {project.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-[var(--ml-soft)]/35 text-[var(--ml-midnight)]">
                  <Briefcase className="w-3.5 h-3.5 text-[var(--ml-plum)]" />
                  {project.role}
                </span>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white border border-[var(--ml-soft)]/60 text-[var(--ml-midnight)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Case Study Sections */}
            <div className="mt-7 space-y-4">
              <div className="rounded-xl bg-white p-5 border border-[var(--ml-soft)]/60">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--ml-midnight)] mb-2">
                  <Target className="w-4 h-4 text-[var(--ml-muted)]" />
                  <h4>Project Overview</h4>
                </div>
                <p className="text-sm text-[var(--ml-plum)] leading-relaxed">{project.overview}</p>
              </div>

              <div className="rounded-xl bg-white p-5 border border-[var(--ml-soft)]/60">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--ml-midnight)] mb-2">
                  <AlertCircle className="w-4 h-4 text-[var(--ml-muted)]" />
                  <h4>Business Problem</h4>
                </div>
                <p className="text-sm text-[var(--ml-plum)] leading-relaxed">
                  {project.businessProblem}
                </p>
              </div>

              <div className="rounded-xl bg-white p-5 border border-[var(--ml-soft)]/60">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--ml-midnight)] mb-3">
                  <CheckCircle2 className="w-4 h-4 text-[var(--ml-muted)]" />
                  <h4>My Responsibilities</h4>
                </div>
                <ul className="space-y-2">
                  {project.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--ml-midnight)]/90"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--ml-muted)] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-5 border border-[var(--ml-soft)]/60">
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--ml-midnight)] mb-2">
                    <Cpu className="w-4 h-4 text-[var(--ml-muted)]" />
                    <h4>Technical Approach</h4>
                  </div>
                  <p className="text-sm text-[var(--ml-plum)] leading-relaxed">
                    {project.technicalApproach}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-5 border border-[var(--ml-soft)]/60">
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--ml-midnight)] mb-2">
                    <ShieldCheck className="w-4 h-4 text-[var(--ml-muted)]" />
                    <h4>Testing Strategy</h4>
                  </div>
                  <ul className="space-y-1.5">
                    {project.testingStrategy.map((strategy) => (
                      <li
                        key={strategy}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--ml-midnight)]/90"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ml-plum)] mt-1.5 shrink-0" />
                        <span>{strategy}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl bg-white p-5 border border-[var(--ml-soft)]/60">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--ml-midnight)] mb-3">
                  <Lightbulb className="w-4 h-4 text-[var(--ml-muted)]" />
                  <h4>Challenges &amp; Solutions</h4>
                </div>
                <div className="space-y-3">
                  {project.challengesAndSolutions.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-[var(--ml-cloud)] border border-[var(--ml-soft)]/55 space-y-1.5"
                    >
                      <p className="text-xs font-semibold text-[var(--ml-midnight)]">
                        Challenge:{' '}
                        <span className="font-normal text-[var(--ml-plum)]">{item.challenge}</span>
                      </p>
                      <p className="text-xs font-semibold text-[var(--ml-plum)]">
                        Solution:{' '}
                        <span className="font-normal text-[var(--ml-midnight)]/90">
                          {item.solution}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[var(--ml-midnight)] text-[var(--ml-cloud)] p-5 border border-[var(--ml-plum)]">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--ml-soft)] mb-2">
                  <TrendingUp className="w-4 h-4 text-[var(--ml-muted)]" />
                  <h4>Results</h4>
                </div>
                <p className="text-sm text-[var(--ml-soft)]/90 leading-relaxed">
                  {project.results}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

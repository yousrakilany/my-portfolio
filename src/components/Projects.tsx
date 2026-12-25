import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Star, CheckCircle2 } from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/projects';
import { SectionHeading } from './MotionPrimitives';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProject = projectsData.find((p) => p.featured) ?? projectsData[0];
  const primaryProjects = projectsData.filter(
    (p) => p.tier === 'primary' && p.id !== featuredProject.id
  );
  const otherProjects = projectsData.filter((p) => p.tier === 'other');

  return (
    <section id="projects" className="py-20 relative bg-[var(--ml-cloud)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Products, Automation & QA Ownership"
          subtitle="Click any project to inspect responsibilities, technical approach, testing strategy, and outcomes."
          theme="light"
        />

        {/* Main Featured Case Study: Rabeh */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -4 }}
          onClick={() => setSelectedProject(featuredProject)}
          className="group rounded-3xl ml-card-light p-6 sm:p-8 mb-8 cursor-pointer transition-all border-2 border-[var(--ml-plum)]/30 hover:border-[var(--ml-plum)] hover:shadow-[0_24px_48px_-18px_rgba(50,30,61,0.28)]"
        >
          <div className="grid lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-5 space-y-4">
              <ProjectArtwork
                variant={featuredProject.accentVariant}
                title={featuredProject.title}
              />
              <div className="flex flex-wrap gap-1.5">
                {featuredProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--ml-cloud)] text-[var(--ml-plum)] border border-[var(--ml-soft)]/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider bg-[var(--ml-midnight)] text-[var(--ml-soft)]">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  Main Featured Case Study
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--ml-cloud)] border border-[var(--ml-soft)]/60 text-xs font-semibold text-[var(--ml-midnight)]">
                  <Briefcase className="w-3.5 h-3.5 text-[var(--ml-muted)]" />
                  {featuredProject.role}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ml-midnight)] group-hover:text-[var(--ml-plum)] transition-colors">
                  {featuredProject.title}
                </h3>
                <p className="text-xs font-mono text-[var(--ml-muted)] mt-1">
                  {featuredProject.category}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[var(--ml-plum)] leading-relaxed">
                {featuredProject.shortDescription}
              </p>

              <div className="grid sm:grid-cols-2 gap-2 pt-1">
                {featuredProject.responsibilities.slice(0, 4).map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs text-[var(--ml-midnight)]/90"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ml-muted)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[var(--ml-soft)]/50 flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(featuredProject);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--ml-midnight)] text-[var(--ml-cloud)] text-sm font-semibold group-hover:bg-[var(--ml-plum)] transition-colors cursor-pointer"
                >
                  View Full Case Study
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-[var(--ml-muted)]">
                  01 / 05 · Featured
                </span>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Remaining 4 Primary Featured Projects (2x2 Grid) */}
        <div className="grid md:grid-cols-2 gap-6">
          {primaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedProject(project)}
              className="group rounded-2xl ml-card-light p-5 flex flex-col justify-between cursor-pointer transition-all hover:border-[var(--ml-muted)] hover:shadow-[0_20px_44px_-18px_rgba(57,48,77,0.28)]"
            >
              <div>
                <ProjectArtwork variant={project.accentVariant} title={project.title} />

                <div className="mt-4 space-y-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--ml-muted)]">
                    {project.subtitle}
                  </span>

                  <h3 className="font-display text-xl font-bold text-[var(--ml-midnight)] group-hover:text-[var(--ml-plum)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[var(--ml-plum)]/90 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--ml-cloud)] border border-[var(--ml-soft)]/60 text-xs font-semibold text-[var(--ml-midnight)]">
                  <Briefcase className="w-3.5 h-3.5 text-[var(--ml-muted)]" />
                  <span>{project.role}</span>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--ml-cloud)] text-[var(--ml-plum)] border border-[var(--ml-soft)]/55"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--ml-plum)] text-[var(--ml-cloud)]">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[var(--ml-soft)]/45 flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ml-midnight)] group-hover:text-[var(--ml-muted)] transition-colors cursor-pointer"
                >
                  View Details
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <span className="text-[11px] font-mono text-[var(--ml-muted)]">
                  0{idx + 2} / 05
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Section: Other Products & Testing Experience */}
        <div className="mt-12 pt-8 border-t border-[var(--ml-soft)]/60">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ml-midnight)]">
                Other Products &amp; Testing Experience
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ml-plum)]/85 mt-1">
                Additional enterprise systems tested across manual, API, SQL, and end-to-end cycles.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedProject(project)}
                className="group rounded-xl ml-card-light p-4 flex flex-col justify-between cursor-pointer transition-all hover:border-[var(--ml-muted)]"
              >
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--ml-muted)] font-semibold">
                    {project.subtitle}
                  </p>
                  <h4 className="font-display text-base font-bold text-[var(--ml-midnight)] group-hover:text-[var(--ml-plum)] transition-colors mt-1">
                    {project.title}
                  </h4>
                  <p className="text-xs text-[var(--ml-plum)]/85 leading-relaxed mt-2">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-[var(--ml-soft)]/40 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[var(--ml-muted)]">
                    {project.technologies[0]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ml-midnight)] group-hover:text-[var(--ml-muted)]">
                    Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

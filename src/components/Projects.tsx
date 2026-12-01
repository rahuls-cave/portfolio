import React, { useMemo, useState } from 'react';
import { VERIFIED_PROJECTS } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI and Security',
  'Defensive Security',
  'Security Research',
  'Developer Tools',
  'Learning Projects',
];

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return VERIFIED_PROJECTS;
    return VERIFIED_PROJECTS.filter(
      (project) => project.category === activeCategory,
    );
  }, [activeCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#0D1219] py-16 sm:py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <SectionHeader
              index="03"
              id="projects-heading"
              title="Featured Projects"
              subtitle="Public repositories inspected directly from @rcryptx and @rahuls-cave, presented with accurate status and scope."
            />
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-[#F8FAFC] dark:bg-[#11161D] p-1 self-start xl:mb-12"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] dark:focus-visible:ring-[#38BDF8] ${
                    isSelected
                      ? 'bg-[#1A73E8] dark:bg-[#1E293B] text-white dark:text-[#38BDF8]'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

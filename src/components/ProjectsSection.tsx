'use client';

import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { ProjectCategory } from '../types';
import { ArrowUpRight } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const displayedProjects = projects.filter((project) =>
    filter === 'all' ? true : project.category === filter
  );

  const tabs: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'data', label: 'Data' },
    { id: 'swe', label: 'Software & AI' },
  ];

  return (
    <section id="projects" className="py-12 border-t border-[#e3e0d7] scroll-mt-16">
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 className="text-lg font-semibold text-[#262825]">Projects</h2>

        <div className="flex items-center gap-4 text-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={
                filter === tab.id
                  ? 'font-medium text-[#4a6b5d] underline decoration-[#4a6b5d] underline-offset-4'
                  : 'text-[#73766e] hover:text-[#262825] transition-colors'
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#e3e0d7]">
        {displayedProjects.map((project) => (
          <div key={project.id} className="py-5 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-medium text-[#262825]">{project.title}</h3>

              <div className="flex items-center gap-4 text-sm shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#4a6b5d] hover:text-[#354f44] underline decoration-[#b8c9be] underline-offset-4 transition-colors"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#575a54] hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
                >
                  <span>Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <p className="mt-1.5 text-sm text-[#575a54] leading-relaxed">
              {project.description}
            </p>

            <p className="mt-2 text-xs text-[#6d7168]">
              {project.technologies.join(' · ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

'use client';

import React from 'react';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-12 border-t border-[#e3e0d7] scroll-mt-16">
      <h2 className="text-lg font-semibold text-[#262825] mb-5">Skills</h2>

      <dl className="divide-y divide-[#ebe8e0]">
        {skillCategories.map((cat) => (
          <div
            key={cat.category}
            className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:gap-6"
          >
            <dt className="sm:w-44 shrink-0 text-sm font-medium text-[#262825]">
              {cat.category}
            </dt>
            <dd className="text-sm text-[#575a54] mt-0.5 sm:mt-0">
              {cat.skills.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

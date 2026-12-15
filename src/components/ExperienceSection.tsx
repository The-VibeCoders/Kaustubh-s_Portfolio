'use client';

import React from 'react';
import { experienceData, personalInfo } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const edu = personalInfo.education[0];

  return (
    <section id="experience" className="py-12 border-t border-[#e3e0d7] scroll-mt-16 space-y-10">
      <div>
        <h2 className="text-lg font-semibold text-[#262825] mb-5">Experience</h2>

        <div className="divide-y divide-[#e3e0d7]">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-base font-medium text-[#262825]">{exp.role}</h3>
                  <p className="text-sm text-[#4a6b5d]">
                    {exp.company}
                    {exp.platform ? ` · ${exp.platform}` : ''}
                  </p>
                </div>
                <span className="text-sm text-[#73766e]">{exp.period}</span>
              </div>

              <ul className="mt-2 space-y-1 text-sm text-[#575a54] leading-relaxed">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {edu && (
        <div className="pt-8 border-t border-[#e3e0d7]">
          <h2 className="text-lg font-semibold text-[#262825] mb-4">Education</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-base font-medium text-[#262825]">{edu.degree}</h3>
              <p className="text-sm text-[#575a54] mt-0.5">
                {edu.institution}
                {edu.cgpa ? ` · CGPA ${edu.cgpa}` : ''}
              </p>
            </div>
            <span className="text-sm text-[#73766e]">{edu.year}</span>
          </div>
        </div>
      )}
    </section>
  );
};

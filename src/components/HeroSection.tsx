'use client';

import React from 'react';
import { personalInfo } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#262825]">
        {personalInfo.name}
      </h1>
      <p className="mt-2 text-base font-medium text-[#4a6b5d]">
        {personalInfo.title} · <span className="font-normal text-[#6d7168]">{personalInfo.location}</span>
      </p>

      <p className="mt-5 text-base text-[#575a54] leading-relaxed max-w-2xl">
        {personalInfo.subTitle}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <a
          href="#projects"
          className="px-4 py-2 rounded-md bg-[#4a6b5d] text-[#fcfbf8] font-medium hover:bg-[#3c594d] transition-colors"
        >
          View Projects
        </a>
        <a
          href="#resumes"
          className="px-4 py-2 rounded-md bg-[#fcfbf8] border border-[#d8d4c9] text-[#262825] font-medium hover:border-[#4a6b5d]/60 hover:bg-[#efede6] transition-colors"
        >
          Resumes
        </a>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#575a54] hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
        >
          GitHub
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#575a54] hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${personalInfo.email}`}
          className="text-[#575a54] hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
        >
          Email
        </a>
      </div>
    </section>
  );
};

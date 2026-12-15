'use client';

import React from 'react';
import { resumeFiles } from '../data/portfolioData';

export const ResumesSection: React.FC = () => {
  return (
    <section id="resumes" className="py-12 border-t border-[#e3e0d7] scroll-mt-16">
      <h2 className="text-lg font-semibold text-[#262825] mb-5">Resumes</h2>

      <div className="divide-y divide-[#e3e0d7]">
        {resumeFiles.map((resume) => (
          <div
            key={resume.track}
            className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <h3 className="text-base font-medium text-[#262825]">{resume.title}</h3>
              <p className="text-sm text-[#575a54] mt-0.5">{resume.summary}</p>
            </div>

            <div className="flex items-center gap-4 text-sm shrink-0">
              <a
                href={resume.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4a6b5d] hover:text-[#354f44] underline decoration-[#b8c9be] underline-offset-4 transition-colors"
              >
                Preview
              </a>
              <a
                href={resume.downloadUrl}
                download={resume.filename}
                className="px-3.5 py-1.5 rounded-md bg-[#fcfbf8] border border-[#d8d4c9] text-[#262825] font-medium hover:border-[#4a6b5d]/60 hover:bg-[#efede6] transition-colors"
              >
                Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

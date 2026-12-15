'use client';

import React from 'react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#e3e0d7] py-8 text-sm text-[#6d7168]">
      <div className="max-w-3xl mx-auto px-6 flex items-center justify-between">
        <span>{personalInfo.name}</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="hover:text-[#4a6b5d] transition-colors"
        >
          Back to top
        </button>
      </div>
    </footer>
  );
};

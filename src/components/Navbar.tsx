'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Resumes', href: '#resumes' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#f7f6f2]/95 backdrop-blur-sm border-b border-[#e3e0d7]">
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#" className="text-sm font-semibold text-[#262825] tracking-tight">
          {personalInfo.name}
        </a>

        <nav className="hidden sm:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#575a54] hover:text-[#4a6b5d] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="sm:hidden p-1.5 text-[#575a54] hover:text-[#262825]"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="sm:hidden border-t border-[#e3e0d7] bg-[#f7f6f2] px-6 py-3 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-sm text-[#575a54] hover:text-[#4a6b5d]"
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

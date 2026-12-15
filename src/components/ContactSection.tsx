'use client';

import React, { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { sendContactMessage } from '../lib/sendEmail';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, [submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setSending(true);
    setErrorMsg(null);

    const res = await sendContactMessage({
      name: formData.name,
      email: formData.email,
      message: formData.message,
      website: formData.website,
      startedAt: startedAtRef.current,
    });

    setSending(false);

    if (res.ok) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '', website: '' });
    } else {
      setErrorMsg(res.error || 'Unable to send message right now.');
    }
  };

  return (
    <section id="contact" className="py-12 border-t border-[#e3e0d7] scroll-mt-16">
      <h2 className="text-lg font-semibold text-[#262825] mb-3">Contact</h2>

      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#575a54] mb-6">
        <a
          href={`mailto:${personalInfo.email}`}
          className="hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
        >
          {personalInfo.email}
        </a>
        <a
          href={`tel:${personalInfo.phone}`}
          className="hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
        >
          {personalInfo.phone}
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
        >
          LinkedIn
        </a>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#4a6b5d] underline decoration-[#c7c3b8] underline-offset-4 transition-colors"
        >
          GitHub
        </a>
      </div>

      {submitted ? (
        <div className="p-5 rounded-md border border-[#cddcd1] bg-[#edf3ee] text-sm text-[#262825] space-y-2">
          <p className="font-medium">Message sent.</p>
          <p className="text-[#575a54]">Delivered to {personalInfo.email}.</p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-[#4a6b5d] hover:text-[#354f44] underline underline-offset-4"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl relative">
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
          >
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              maxLength={100}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Name *"
              className="w-full px-3 py-2 rounded-md border border-[#d8d4c9] bg-[#fcfbf8] text-sm text-[#262825] placeholder:text-[#8c8e85] focus:outline-none focus:border-[#4a6b5d]"
            />
            <input
              type="email"
              required
              maxLength={160}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Email *"
              className="w-full px-3 py-2 rounded-md border border-[#d8d4c9] bg-[#fcfbf8] text-sm text-[#262825] placeholder:text-[#8c8e85] focus:outline-none focus:border-[#4a6b5d]"
            />
          </div>

          <textarea
            required
            rows={4}
            maxLength={3000}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Message *"
            className="w-full px-3 py-2 rounded-md border border-[#d8d4c9] bg-[#fcfbf8] text-sm text-[#262825] placeholder:text-[#8c8e85] focus:outline-none focus:border-[#4a6b5d] resize-y"
          />

          {errorMsg && (
            <p className="text-sm text-[#b94a48]">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="px-4 py-2 rounded-md bg-[#4a6b5d] text-[#fcfbf8] text-sm font-medium hover:bg-[#3c594d] transition-colors disabled:opacity-60"
          >
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </section>
  );
};

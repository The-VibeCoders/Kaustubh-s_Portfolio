import type { Metadata } from 'next';
import './globals.css';
import Script from "next/script";

<Script
  src="https://bots.myservice.com/static/widget.js"
  data-key="pk_live_1iPT-RisN8sUo9BdTUzkyiRLJVdLbrJ3"
  strategy="afterInteractive"
/>
export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Kaustubh Divekar',
  description:
    'Portfolio of Kaustubh Divekar — Data Analyst and Software Engineer building analytics systems, backend APIs, and practical AI tools.',
  authors: [{ name: 'Kaustubh Divekar' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#f7f6f2] text-[#262825] antialiased selection:bg-[#4a6b5d] selection:text-[#fcfbf8]">
        {children}
      </body>
    </html>
  );
}

import React from 'react';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
}

export function SectionHeading({ subtitle, title }: SectionHeadingProps) {
  return (
    <div className="text-center mb-16">
      <span className="text-purple-400 text-sm font-semibold tracking-wider uppercase mb-2 block">{subtitle}</span>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
    </div>
  );
}

"use client";
import React from 'react';
import { MapPin, Code2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SectionHeading } from './SectionHeading';
import { motion } from 'framer-motion';
import LogoLoop from '@/components/ui/LogoLoop';

function UserIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

// Tech logo SVGs for the LogoLoop
const TechLogos = [
  // React
  <svg key="react" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2.139" fill="white"/>
    <ellipse cx="12" cy="12" rx="10" ry="3.9" stroke="white" strokeWidth="1.2" fill="none"/>
    <ellipse cx="12" cy="12" rx="10" ry="3.9" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)"/>
    <ellipse cx="12" cy="12" rx="10" ry="3.9" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)"/>
  </svg>,
  // Next.js
  <svg key="nextjs" width="48" height="48" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 14.5L8 9.5V16H7V8h1l8 8.5V8H17v8.5h-1.5z"/>
  </svg>,
  // Tailwind
  <svg key="tailwind" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 6C9.6 6 8.1 7.2 7.5 9.6c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.174.668 1.715 1.219C13.24 10.39 14.205 11.4 16.5 11.4c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.174-.668-1.715-1.219C15.26 7.01 14.295 6 12 6zM7.5 11.4C5.1 11.4 3.6 12.6 3 15c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.174.668 1.715 1.219C8.74 15.79 9.705 16.8 12 16.8c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.174-.668-1.715-1.219C10.76 12.41 9.795 11.4 7.5 11.4z" fill="white"/>
  </svg>,
  // TypeScript
  <svg key="typescript" width="48" height="48" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.58.274.93.418l.822.335c.63.259 1.184.558 1.662.898.478.34.867.737 1.166 1.193.3.456.45.99.45 1.6 0 .738-.192 1.386-.576 1.944-.384.558-.921.991-1.612 1.3-.691.308-1.501.462-2.43.462-.747 0-1.44-.066-2.079-.198a12.17 12.17 0 0 1-1.854-.555V16.24a6.65 6.65 0 0 0 .905.427c.331.127.67.238 1.017.331.347.093.682.144 1.005.155.323.011.617-.022.882-.1a2.1 2.1 0 0 0 .65-.303 1.35 1.35 0 0 0 .408-.484.9.9 0 0 0 .098-.475c0-.198-.063-.387-.188-.567a2.05 2.05 0 0 0-.563-.492 9.54 9.54 0 0 0-.955-.484c-.387-.17-.836-.364-1.347-.582-.497-.21-.944-.44-1.34-.69a4.5 4.5 0 0 1-1.02-.899 3.72 3.72 0 0 1-.65-1.187 4.65 4.65 0 0 1-.23-1.531c0-.716.186-1.34.558-1.866.372-.528.887-.938 1.544-1.231.657-.294 1.419-.44 2.288-.44zM11.25 8.25H8.625v10.5H6v-10.5H3.375v-2.25h7.875v2.25z"/>
  </svg>,
  // Vercel
  <svg key="vercel" width="48" height="48" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 22.525H0l12-21.05 12 21.05z"/>
  </svg>,
  // GitHub
  <svg key="github" width="48" height="48" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>,
  // Docker
  <svg key="docker" width="48" height="48" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z"/>
  </svg>,
  // Figma
  <svg key="figma" width="40" height="48" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zm-4.587-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117v-6.038H8.148zm4.587 16.001h-.734c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v4.49c0 2.476-2.014 4.49-4.49 4.49zm-1.471-7.509v3.019c0 1.665 1.354 3.019 3.019 3.019 1.665 0 3.02-1.354 3.02-3.019v-3.019h-3.02c-1.665 0-3.019 1.354-3.019 3.019v-3.019zm7.51 0c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49c2.476 0 4.49 2.014 4.49 4.49 0 2.476-2.014 4.49-4.49 4.49zm0-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019 3.019-1.354 3.019-3.019-1.354-3.019-3.019-3.019z"/>
  </svg>,
];

export default function About() {
  return (
    <section id="tentang">
      <SectionHeading subtitle="Overview" title="About The Developer" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          className="md:col-span-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-8 h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><UserIcon /></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Who Am I?</h3>
            </div>
            <p className="text-slate-400 dark:text-slate-400 leading-relaxed">
              Halo! Saya Iqbal, seorang Fullstack Developer yang berbasis di Indonesia. Saya memiliki passion mendalam dalam menciptakan antarmuka digital yang tidak hanya fungsional tetapi juga memanjakan mata. Dengan latar belakang Teknik Informatika, saya menjembatani logika kode dengan estetika desain.
            </p>
          </Card>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <h2 className="text-5xl font-bold text-slate-900 dark:text-white mb-2">5<span className="text-purple-500">+</span></h2>
            <p className="text-xs text-slate-400 dark:text-slate-400 uppercase tracking-widest mb-6">Years Experience</p>
            <div className="w-12 h-[1px] bg-slate-700 mb-6"></div>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">50<span className="text-blue-500">+</span></h2>
            <p className="text-xs text-slate-400 dark:text-slate-400 uppercase tracking-widest">Projects Done</p>
          </Card>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-6 flex items-center justify-between h-full">
            <div>
              <h4 className="text-slate-900 dark:text-white font-bold mb-1">Base Station</h4>
              <p className="text-sm text-slate-400 dark:text-slate-400 mb-3">Subang, Jawa Barat, Indonesia (GMT+7)</p>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                Open for Remote Work
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-green-500">
              <MapPin size={20} />
            </div>
          </Card>
        </motion.div>

        <motion.div 
          className="md:col-span-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="p-6 h-full">
            <h4 className="text-slate-900 dark:text-white font-bold mb-4">Core Stack</h4>
            <div className="flex flex-wrap gap-3">
              {['React', 'Tailwind', 'Node.js', 'Next.js', 'Figma'].map(tech => (
                <span key={tech} className="px-4 py-2 bg-white dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                  <Code2 size={14} className="text-purple-400" /> {tech}
                </span>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* LogoLoop — Tech Stack Visual Marquee */}
      <motion.div
        className="mt-12 py-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <p className="text-center text-xs text-slate-600 dark:text-slate-600 uppercase tracking-widest mb-6 font-semibold">
          Technologies I Work With
        </p>
        <LogoLoop
          items={TechLogos}
          speed={0.8}
          direction="left"
          pauseOnHover={true}
          logoSize={48}
          logoGap={56}
        />
      </motion.div>
    </section>
  );
}

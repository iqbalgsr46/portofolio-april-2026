"use client";
import React from 'react';
import { MapPin, Code2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SectionHeading } from './SectionHeading';
import { motion } from 'framer-motion';

function UserIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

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
              <h3 className="text-xl font-bold text-white">Who Am I?</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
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
            <h2 className="text-5xl font-bold text-white mb-2">5<span className="text-purple-500">+</span></h2>
            <p className="text-xs text-slate-400 uppercase tracking-widest mb-6">Years Experience</p>
            <div className="w-12 h-[1px] bg-slate-700 mb-6"></div>
            <h2 className="text-4xl font-bold text-white mb-2">50<span className="text-blue-500">+</span></h2>
            <p className="text-xs text-slate-400 uppercase tracking-widest">Projects Done</p>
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
              <h4 className="text-white font-bold mb-1">Base Station</h4>
              <p className="text-sm text-slate-400 mb-3">Jakarta, Indonesia (GMT+7)</p>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                Open for Remote Work
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-green-500">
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
            <h4 className="text-white font-bold mb-4">Core Stack</h4>
            <div className="flex flex-wrap gap-3">
              {['React', 'Tailwind', 'Node.js', 'Next.js', 'Figma'].map(tech => (
                <span key={tech} className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-300 flex items-center gap-2">
                  <Code2 size={14} className="text-purple-400" /> {tech}
                </span>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

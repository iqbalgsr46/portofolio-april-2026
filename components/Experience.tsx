"use client";
import React from 'react';
import { Card } from '@/components/ui/card';
import { SectionHeading } from './SectionHeading';
import { Briefcase, Code2, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    year: '2023 - Now',
    title: 'Senior Frontend Dev',
    company: 'Tech Startup Unicorn',
    desc: 'Memimpin tim 5 orang developer. Implementasi arsitektur Micro-frontend dan optimasi performa web hingga 40%.',
    icon: <Briefcase size={24} />
  },
  {
    year: '2026',
    title: 'Web Developer',
    company: 'Freelance Professional',
    desc: 'Menyelesaikan 30+ proyek website internasional. Spesialisasi dalam pembuatan toko online dan landing page konversi tinggi.',
    icon: <Code2 size={24} />
  },
  {
    year: '2025 - Sekarang',
    title: 'Sarjana Komputer',
    company: 'Universitas Pelita Bangsa',
    desc: 'Lulus Cum Laude (IPK 3.8). Ketua Divisi Riset & Teknologi BEM Fakultas. Pemenang Hackathon Nasional 2019.',
    icon: <GraduationCap size={24} />
  }
];

export default function Experience() {
  return (
    <section id="edukasi">
      <SectionHeading subtitle="Perjalanan" title="Edukasi & Pengalaman" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <Card className="p-8 relative group hover:-translate-y-2 transition-transform duration-300 h-full">
              <div className="absolute top-6 right-6 text-slate-700 group-hover:text-purple-500/20 transition-colors">
                {exp.icon}
              </div>
              <div className="inline-block px-3 py-1 bg-purple-500/10 text-purple-400 text-xs font-semibold rounded-full mb-4">
                {exp.year}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{exp.title}</h3>
              <p className="text-sm text-slate-400 dark:text-slate-500 mb-6">{exp.company}</p>
              <p className="text-slate-400 dark:text-slate-400 text-sm leading-relaxed">{exp.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

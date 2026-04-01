"use client";
import React from 'react';
import { Card } from '@/components/ui/card';
import { SectionHeading } from './SectionHeading';
import { Code2, Palette, Terminal, MonitorSmartphone, GitBranch, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const SKILLS = [
  { icon: <Code2 size={24} />, name: 'React JS', desc: 'Frontend Library', color: 'text-blue-400' },
  { icon: <Palette size={24} />, name: 'Tailwind CSS', desc: 'Utility-first Framework', color: 'text-cyan-400' },
  { icon: <Terminal size={24} />, name: 'JavaScript ES6+', desc: 'Programming Language', color: 'text-yellow-400' },
  { icon: <MonitorSmartphone size={24} />, name: 'Figma', desc: 'UI/UX Design Tool', color: 'text-purple-400' },
  { icon: <GitBranch size={24} />, name: 'Git & Github', desc: 'Version Control', color: 'text-orange-400' },
  { icon: <Database size={24} />, name: 'Node & Next.js', desc: 'Fullstack Framework', color: 'text-green-400' }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Skills() {
  return (
    <section id="skills">
      <SectionHeading subtitle="Tech Stack" title="Tools & Workflow" />
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {SKILLS.map((skill, idx) => (
          <motion.div key={idx} variants={item}>
            <Card className="p-6 flex items-start gap-4 hover:bg-white dark:bg-slate-800/50 group cursor-default">
              <div className={`p-3 rounded-xl bg-white dark:bg-slate-800 group-hover:scale-110 transition-transform ${skill.color}`}>
                {skill.icon}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{skill.name}</h4>
                <p className="text-sm text-slate-400 dark:text-slate-500">{skill.desc}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

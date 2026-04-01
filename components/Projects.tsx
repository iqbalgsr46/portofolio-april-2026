"use client";
import React from 'react';
import { Card } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Projects() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="proyek">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="text-purple-400 text-sm font-semibold tracking-wider uppercase mb-2 block">Portofolio</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">Selected Works</h2>
        </div>
        <a href="#" className="hidden md:flex items-center gap-2 text-sm text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:text-white transition-colors">
          Lihat Semua <ChevronRight size={16} />
        </a>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px]"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Large Project Card */}
        <motion.div variants={item} className="md:col-span-7 md:row-span-2 h-full">
          <Card className="relative overflow-hidden group p-0 h-full border-none rounded-3xl">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" alt="Dashboard" className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent flex flex-col justify-end p-8 border border-slate-200 dark:border-slate-800/50 rounded-3xl">
              <span className="text-purple-400 text-xs font-bold mb-2 uppercase tracking-wider">E-Commerce</span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Zenith Dashboard</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md">Zenith adalah solusi dashboard analitik komprehensif yang dirancang untuk memudahkan pemantauan data real-time.</p>
            </div>
          </Card>
        </motion.div>

        {/* Top Right Project */}
        <motion.div variants={item} className="md:col-span-5 md:row-span-1 h-full">
          <Card className="p-0 relative overflow-hidden group h-full border-none rounded-3xl">
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" alt="Analytics" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-slate-900 to-transparent border border-slate-200 dark:border-slate-800/50 rounded-3xl">
               <h3 className="text-lg font-bold text-slate-900 dark:text-white">DataViz Platform</h3>
            </div>
          </Card>
        </motion.div>

        {/* Bottom Right Split */}
        <motion.div variants={item} className="md:col-span-5 md:row-span-1 grid grid-cols-2 gap-6 h-full">
           <Card className="p-0 relative overflow-hidden group flex items-center justify-center bg-gradient-to-br from-red-500/20 to-slate-900 h-full">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center text-3xl font-bold text-slate-900 dark:text-white shadow-lg group-hover:scale-110 transition-transform">N</div>
           </Card>
           <Card className="p-0 relative overflow-hidden group h-full border-none rounded-2xl">
             <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=500" alt="App" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 rounded-2xl border border-slate-200 dark:border-slate-800/50" />
           </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}

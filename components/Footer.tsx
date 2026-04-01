"use client";
import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Linkedin, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <footer className="relative border-t border-black/5 dark:border-white/5 pt-32 pb-10 overflow-hidden mt-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm text-slate-400 dark:text-slate-500 font-semibold tracking-wider uppercase mb-6">What's Next?</p>
            <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-8">
              Let's build something <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">
                legendary together.
              </span>
            </h2>
            
            <a href="mailto:hello@iqbaldev.com" className="inline-flex items-center gap-3 text-2xl md:text-4xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-white transition-colors border-b-2 border-slate-300 dark:border-slate-700 hover:border-purple-500 pb-2 mb-32">
              ikbalgsr46@gmail.com <ExternalLink size={28} />
            </a>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-slate-200 dark:border-slate-800/50">
            <div className="flex gap-6 mb-4 md:mb-0 text-sm font-medium">
              <a href="#beranda" className="text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:text-white">Beranda</a>
              <a href="#tentang" className="text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:text-white">Tentang</a>
              <a href="#proyek" className="text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:text-white">Proyek</a>
              <a href="#kontak" className="text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:text-white">Kontak</a>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:text-white"><Github size={20} /></a>
              <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:text-white"><Linkedin size={20} /></a>
              <div className="flex items-center gap-2 text-sm text-slate-400 dark:text-slate-500 ml-4">
                Local time: {time} WIB
                <span className="flex items-center gap-1.5 ml-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Online Status
                </span>
              </div>
            </div>
          </div>
          
          <p className="text-left text-xs text-slate-600 mt-8">
            © 2026 IqbalDev. Built with Next.js, shadcn/ui & Framer Motion.
          </p>
        </div>
      </footer>
      
      {/* Back to top button */}
      <a href="#beranda" className="fixed bottom-8 right-8 w-12 h-12 rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 backdrop-blur-sm flex items-center justify-center text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:text-white hover:border-purple-500 transition-all z-50 group">
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
      </a>
    </>
  );
}

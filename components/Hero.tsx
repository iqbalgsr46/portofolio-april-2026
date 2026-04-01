"use client";
import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const TypingEffect = ({ 
  text, 
  delay = 0, 
  speed = 30, 
  className = "", 
  showCursor = false,
  onComplete
}: { 
  text: string, 
  delay?: number, 
  speed?: number, 
  className?: string, 
  showCursor?: boolean,
  onComplete?: () => void
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let interval: NodeJS.Timeout;

    timeout = setTimeout(() => {
      setIsTyping(true);
      let currentIndex = 0;
      interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayedText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
          setIsDone(true);
          if (onComplete) onComplete();
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay, speed, onComplete]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && (isTyping || !isDone) && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-[4px] h-[0.9em] bg-purple-500 align-middle ml-1"
        />
      )}
    </span>
  );
};

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="beranda" className="min-h-[80vh] flex flex-col md:flex-row items-center gap-12 pt-10">
      <motion.div 
        className="flex-1 space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/50 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          Open to Work 2025
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white leading-[1.1] min-h-[140px] md:min-h-[170px]">
          <TypingEffect text="Solusi Kreatif" delay={500} speed={50} /> <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            <TypingEffect text="Dunia Digital" delay={1500} speed={60} showCursor={true} />
          </span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-lg text-slate-400 dark:text-slate-400 max-w-lg leading-relaxed min-h-[120px]">
          <span className="text-slate-900 dark:text-white font-medium">
            <TypingEffect text="Saya seorang Problem Solver." delay={2500} speed={40} />
          </span>
          <br/><br/>
          <TypingEffect text="Mengubah ide kompleks menjadi website modern, responsif, dan interaktif yang membantu bisnis Anda tumbuh lebih cepat." delay={3800} speed={25} />
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4">
          <a href="#proyek" className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-slate-900 dark:text-white rounded-xl font-medium flex items-center gap-2 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">
            Lihat Portfolio <ChevronRight size={18} />
          </a>
          <a href="#tentang" className="px-8 py-3.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-medium hover:bg-white dark:bg-slate-800 transition-all">
            Tentang Saya
          </a>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center gap-12 pt-8 border-t border-slate-200 dark:border-slate-800/50">
          <div>
            <h4 className="text-3xl font-bold text-slate-900 dark:text-white">5+</h4>
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1">Pengalaman</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-slate-900 dark:text-white">50+</h4>
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1">Proyek</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-slate-900 dark:text-white">20+</h4>
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1">Klien</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        className="flex-1 relative w-full max-w-lg mx-auto md:mr-0 mt-12 md:mt-0"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white dark:bg-slate-800 relative grayscale hover:grayscale-0 transition-all duration-700">
          <img src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800" alt="Profile" className="w-full h-full object-cover opacity-60" />
        </div>
        
        <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-20 w-[90%] md:w-80 bg-[#11131F] border border-slate-300 dark:border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-[bounce_4s_infinite_ease-in-out]">
          <div className="flex items-center gap-2 px-4 py-3 bg-[#1A1D2D] border-b border-slate-300 dark:border-slate-700">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-xs text-slate-400 dark:text-slate-400 font-mono">_ app.js</span>
          </div>
          <div className="p-5 font-mono text-xs md:text-sm">
            <p><span className="text-purple-400">const</span> <span className="text-blue-400">identity</span> <span className="text-slate-900 dark:text-white">=</span> {'{'}</p>
            <p className="pl-4"><span className="text-slate-600 dark:text-slate-300">name:</span> <span className="text-green-400">"IqbalDev"</span>,</p>
            <p className="pl-4"><span className="text-slate-600 dark:text-slate-300">role:</span> <span className="text-green-400">"Fullstack Developer"</span>,</p>
            <p className="pl-4"><span className="text-slate-600 dark:text-slate-300">passion:</span> <span className="text-green-400">"Building Great UI"</span></p>
            <p>{'}'}</p>
            <div className="mt-4 flex items-center text-slate-400 dark:text-slate-500">
              <span className="animate-pulse">_</span>
              <div className="ml-auto w-3 h-4 bg-white/20 -skew-x-12"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

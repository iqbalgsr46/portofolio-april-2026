"use client";
import React, { useState, useEffect } from 'react';
import { Menu, X, Star, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mencegah scroll pada body saat menu mobile terbuka
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Edukasi', href: '#edukasi' },
    { name: 'Skills', href: '#skills', special: true },
    { name: 'Proyek', href: '#proyek' },
    { name: 'Testimonial', href: '#testimonial' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-[#05050A]/80 backdrop-blur-md border-b border-zinc-200 dark:border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-1 z-50">
          <span className="text-purple-500">&lt;</span>
          IqbalDev
          <span className="text-purple-500">/&gt;</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.href} 
              className={link.special ? "px-4 py-2 bg-slate-100 dark:bg-slate-800/50 rounded-full text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-900 dark:text-white transition-colors"}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-900 dark:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-white dark:bg-slate-800"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <a href="#kontak" className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-slate-900 dark:text-white rounded-full font-medium hover:opacity-90 transition-opacity">
            Hubungi Saya
          </a>
        </div>

        {/* Mobile Menu Toggle & Theme Toggle */}
        <div className="md:hidden flex items-center gap-4 z-50 relative">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-900 dark:text-white transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <button 
            className="p-2 text-slate-600 dark:text-slate-300" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown & Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay untuk menutup menu ketika klik di luar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-white/60 dark:bg-[#05050A]/60 backdrop-blur-sm z-40 h-screen"
            />
            
            {/* Menu Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-[#05050A]/95 border-b border-zinc-200 dark:border-slate-800/50 shadow-2xl z-50 overflow-y-auto max-h-[calc(100vh-80px)]"
            >
            <div className="px-6 pt-4 pb-8 space-y-4 flex flex-col">
              {navLinks.map((link, idx) => (
                <a 
                  key={idx} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-900 dark:text-white transition-colors py-2"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-zinc-200 dark:border-slate-800/50 flex flex-col gap-4">
                <a 
                  href="#kontak" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-slate-900 dark:text-white rounded-xl font-medium"
                >
                  Hubungi Saya
                </a>
              </div>
            </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

"use client";
import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Star, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const REVIEWS = [
  { name: 'Budi Santoso', role: 'CEO, TechStart', text: 'Sangat puas dengan hasilnya. Animasi web yang smooth membuat brand kami terlihat premium.', color: 'bg-purple-500' },
  { name: 'Rina Melati', role: 'Marketing Dir', text: 'Kode yang bersih dan mudah dimaintain oleh tim internal kami. Komunikasi juga sangat lancar.', color: 'bg-emerald-500' },
  { name: 'Siti Aminah', role: 'Owner, HijabStore', text: 'Revisi cepat dan komunikasi sangat lancar. Sangat direkomendasikan untuk proyek e-commerce.', color: 'bg-rose-500' },
  { name: 'David Tan', role: 'CTO, Skewer', text: 'Kerja cepat dan tanggap. Hasil akhir melebihi ekspektasi awal kami.', color: 'bg-orange-500' }
];

export default function Testimonials() {
  return (
    <section id="testimonial">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Reviews List */}
        <div className="space-y-4">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-6 flex gap-4">
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-slate-900 dark:text-white font-bold ${rev.color}`}>
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-3">"{rev.text}"</p>
                  <h4 className="text-slate-900 dark:text-white font-semibold text-sm">{rev.name}</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{rev.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Review Form */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.3 }}
           className="sticky top-32"
        >
          <Card className="p-8">
            <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase mb-2 block">Testimonial</span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Bagikan Pengalaman Anda</h3>
            
            <div className="mb-8 p-4 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-300 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-xs text-slate-400 dark:text-slate-400">LIVE PREVIEW</span>
              </div>
              <div className="flex gap-1 text-yellow-500 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-sm text-slate-400 dark:text-slate-400 italic mb-4">"Ulasan Anda akan muncul di sini secara real-time..."</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs text-slate-900 dark:text-white">?</div>
                <div>
                  <h5 className="text-sm font-bold text-slate-900 dark:text-white">Nama Anda</h5>
                  <p className="text-xs text-slate-400 dark:text-slate-500">Perusahaan</p>
                </div>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <Input type="text" placeholder="Nama Anda" />
                <Input type="text" placeholder="Perusahaan" />
              </div>
              <Textarea rows={4} placeholder="Tulis ulasan singkat..." className="resize-none" />
              <Button type="submit" className="w-full font-bold py-6">
                Kirim Ulasan <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { SectionHeading } from './SectionHeading';
import { Mail, MapPin, Linkedin, ExternalLink, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="kontak">
      <SectionHeading subtitle="Hubungi Saya" title="Let's Connect" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info Cards */}
        <motion.div 
          className="lg:col-span-5 flex flex-col gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-6 flex-1 flex flex-col justify-center group cursor-pointer hover:border-purple-500/50">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Mail size={24} />
              </div>
              <ExternalLink size={20} className="text-slate-600 group-hover:text-purple-400 transition-colors" />
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Email Resmi</p>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">ikbalgsr46@gmail.com</h4>
          </Card>

          <Card className="p-6">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-4">
              <MapPin size={20} />
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Base Location</p>
            <h4 className="text-slate-900 dark:text-white font-bold">Subang, Jawa Barat, Indonesia</h4>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 flex flex-col items-center justify-center text-slate-400 dark:text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all cursor-pointer">
              <Linkedin size={28} className="mb-2" />
              <span className="text-sm font-medium">LinkedIn</span>
            </Card>
            <Card className="p-6 flex flex-col items-center justify-center text-slate-400 dark:text-slate-400 hover:text-green-400 hover:border-green-500/30 transition-all cursor-pointer">
              <svg className="w-7 h-7 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.891-4.443 9.893-9.892.001-5.447-4.445-9.89-9.893-9.89-5.448 0-9.893 4.443-9.893 9.892 0 1.912.552 3.593 1.558 5.16l-.805 2.942 3.018-.797zm8.428-11.082c-.221-.442-1.018-.619-1.393-.805-.442-.221-2.618-1.293-3.024-1.44-.407-.146-.704-.221-1.001.221-.295.442-1.143 1.44-1.4 1.735-.258.295-.516.332-.958.111-.442-.221-1.868-.689-3.56-2.208-1.317-1.183-2.206-2.645-2.464-3.087-.258-.442-.028-.681.193-.902.199-.198.442-.516.663-.773.221-.258.295-.442.442-.737.147-.295.074-.553-.037-.773-.111-.221-1.001-2.414-1.371-3.303-.358-.863-.722-.746-1.001-.76-.258-.012-.554-.012-.849-.012-.295 0-.775.111-1.18.553-.406.442-1.549 1.511-1.549 3.685 0 2.174 1.586 4.276 1.807 4.57.221.295 3.118 4.764 7.556 6.68 1.056.456 1.88.729 2.524.933 1.061.336 2.025.288 2.784.175.852-.128 2.618-1.069 2.986-2.1.368-1.031.368-1.914.258-2.1-.111-.184-.406-.295-.848-.516z"/></svg>
              <span className="text-sm font-medium">WhatsApp</span>
            </Card>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div 
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-8 h-full">
            <div className="flex items-center gap-2 mb-8">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="ml-2 text-sm font-bold text-slate-900 dark:text-white">Send Message_</span>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-slate-400 dark:text-slate-400 uppercase tracking-wider">Name</label>
                  <Input type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-slate-400 dark:text-slate-400 uppercase tracking-wider">Email Address</label>
                  <Input type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-400 dark:text-slate-400 uppercase tracking-wider">Select Project Type</label>
                <Select>
                  <option value="web">Website Development</option>
                  <option value="uiux">UI/UX Design</option>
                  <option value="app">Mobile App</option>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-400 dark:text-slate-400 uppercase tracking-wider">Tell me about your project...</label>
                <Textarea rows={4} className="resize-none" />
              </div>
              <Button type="submit" variant="default" className="w-auto h-auto py-3 px-8 bg-white text-slate-900 font-bold hover:bg-slate-200">
                Send Message <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

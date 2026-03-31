import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ChevronRight, Github, Linkedin, Mail, 
  MapPin, Send, ExternalLink, Code2, Palette, 
  Terminal, MonitorSmartphone, GitBranch, Database,
  Star, Quote, GraduationCap, Briefcase
} from 'lucide-react';

// --- DATA DUMMY ---
const SKILLS = [
  { icon: <Code2 size={24} />, name: 'React JS', desc: 'Frontend Library', color: 'text-blue-400' },
  { icon: <Palette size={24} />, name: 'Tailwind CSS', desc: 'Utility-first Framework', color: 'text-cyan-400' },
  { icon: <Terminal size={24} />, name: 'JavaScript ES6+', desc: 'Programming Language', color: 'text-yellow-400' },
  { icon: <MonitorSmartphone size={24} />, name: 'Figma', desc: 'UI/UX Design Tool', color: 'text-purple-400' },
  { icon: <GitBranch size={24} />, name: 'Git & Github', desc: 'Version Control', color: 'text-orange-400' },
  { icon: <Database size={24} />, name: 'Node & Next.js', desc: 'Fullstack Framework', color: 'text-green-400' }
];

const EXPERIENCES = [
  {
    year: '2023 - Now',
    title: 'Senior Frontend Dev',
    company: 'Tech Startup Unicorn',
    desc: 'Memimpin tim 5 orang developer. Implementasi arsitektur Micro-frontend dan optimasi performa web hingga 40%.',
    icon: <Briefcase size={24} />
  },
  {
    year: '2020 - 2023',
    title: 'Web Developer',
    company: 'Freelance Professional',
    desc: 'Menyelesaikan 30+ proyek website internasional. Spesialisasi dalam pembuatan toko online dan landing page konversi tinggi.',
    icon: <Code2 size={24} />
  },
  {
    year: '2016 - 2020',
    title: 'Sarjana Komputer',
    company: 'Universitas Teknologi',
    desc: 'Lulus Cum Laude (IPK 3.8). Ketua Divisi Riset & Teknologi BEM Fakultas. Pemenang Hackathon Nasional 2019.',
    icon: <GraduationCap size={24} />
  }
];

const REVIEWS = [
  { name: 'Budi Santoso', role: 'CEO, TechStart', text: 'Sangat puas dengan hasilnya. Animasi web yang smooth membuat brand kami terlihat premium.', color: 'bg-purple-500' },
  { name: 'Rina Melati', role: 'Marketing Dir', text: 'Kode yang bersih dan mudah dimaintain oleh tim internal kami. Komunikasi juga sangat lancar.', color: 'bg-emerald-500' },
  { name: 'Siti Aminah', role: 'Owner, HijabStore', text: 'Revisi cepat dan komunikasi sangat lancar. Sangat direkomendasikan untuk proyek e-commerce.', color: 'bg-rose-500' },
  { name: 'David Tan', role: 'CTO, Skewer', text: 'Kerja cepat dan tanggap. Hasil akhir melebihi ekspektasi awal kami.', color: 'bg-orange-500' }
];

// --- KOMPONEN BANTUAN ---
const Card = ({ children, className = '' }) => (
  <div className={`bg-slate-900/40 backdrop-blur-md border border-slate-800/50 rounded-2xl hover:border-slate-700 transition-colors duration-300 ${className}`}>
    {children}
  </div>
);

const SectionHeading = ({ subtitle, title }) => (
  <div className="text-center mb-16">
    <span className="text-purple-400 text-sm font-semibold tracking-wider uppercase mb-2 block">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl font-bold text-slate-100">{title}</h2>
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#05050A] text-slate-300 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* Background Glow Effects */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#05050A]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="text-xl font-bold text-white flex items-center gap-1">
            <span className="text-purple-500">&lt;</span>
            IqbalDev
            <span className="text-purple-500">/&gt;</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#beranda" className="text-slate-300 hover:text-white transition-colors">Beranda</a>
            <a href="#tentang" className="text-slate-300 hover:text-white transition-colors">Tentang</a>
            <a href="#edukasi" className="text-slate-300 hover:text-white transition-colors">Edukasi</a>
            <a href="#skills" className="px-4 py-2 bg-slate-800/50 rounded-full text-white border border-slate-700">Skills</a>
            <a href="#proyek" className="text-slate-300 hover:text-white transition-colors">Proyek</a>
            <a href="#testimonial" className="text-slate-300 hover:text-white transition-colors">Testimonial</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-white"><Star size={20} /></button>
            <a href="#kontak" className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-medium hover:opacity-90 transition-opacity">
              Hubungi Saya
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-slate-300" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-32 relative z-10">

        {/* --- HERO SECTION --- */}
        <section id="beranda" className="min-h-[80vh] flex flex-col md:flex-row items-center gap-12 pt-10">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50 text-xs font-medium text-slate-300">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
              Open to Work 2025
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1]">
              Solusi Kreatif <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Dunia Digital
              </span>
            </h1>
            
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
              Saya seorang <span className="text-white font-medium">Problem Solver</span>.<br/><br/>
              Mengubah ide kompleks menjadi website modern, responsif, dan interaktif yang membantu bisnis Anda tumbuh lebih cepat.
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <a href="#proyek" className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-medium flex items-center gap-2 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">
                Lihat Portfolio <ChevronRight size={18} />
              </a>
              <a href="#tentang" className="px-8 py-3.5 bg-slate-900/50 border border-slate-700 text-white rounded-xl font-medium hover:bg-slate-800 transition-all">
                Tentang Saya
              </a>
            </div>

            <div className="flex items-center gap-12 pt-8 border-t border-slate-800/50">
              <div>
                <h4 className="text-3xl font-bold text-white">5+</h4>
                <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Pengalaman</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white">50+</h4>
                <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Proyek</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white">20+</h4>
                <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">Klien</p>
              </div>
            </div>
          </div>

          <div className="flex-1 relative w-full max-w-lg mx-auto md:mr-0">
            {/* Image Placeholder mimicking the photo */}
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-800 relative grayscale hover:grayscale-0 transition-all duration-700">
              <img src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800" alt="Profile" className="w-full h-full object-cover opacity-60" />
            </div>
            
            {/* Floating Code Window */}
            <div className="absolute -bottom-10 -left-10 md:-left-20 w-80 bg-[#11131F] border border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-[bounce_4s_infinite_ease-in-out]">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#1A1D2D] border-b border-slate-700">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-2 text-xs text-slate-400 font-mono">_ app.js</span>
              </div>
              <div className="p-5 font-mono text-sm">
                <p><span className="text-purple-400">const</span> <span className="text-blue-400">identity</span> <span className="text-white">=</span> {'{'}</p>
                <p className="pl-4"><span className="text-slate-300">name:</span> <span className="text-green-400">"IqbalDev"</span>,</p>
                <p className="pl-4"><span className="text-slate-300">role:</span> <span className="text-green-400">"Fullstack Developer"</span>,</p>
                <p className="pl-4"><span className="text-slate-300">passion:</span> <span className="text-green-400">"Building Great UI"</span></p>
                <p>{'}'}</p>
                <div className="mt-4 flex items-center text-slate-500">
                  <span className="animate-pulse">_</span>
                  <div className="ml-auto w-3 h-4 bg-white/20 -skew-x-12"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- ABOUT OVERVIEW --- */}
        <section id="tentang">
          <SectionHeading subtitle="Overview" title="About The Developer" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-8 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><UserIcon /></div>
                <h3 className="text-xl font-bold text-white">Who Am I?</h3>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Halo! Saya Iqbal, seorang Fullstack Developer yang berbasis di Indonesia. Saya memiliki passion mendalam dalam menciptakan antarmuka digital yang tidak hanya fungsional tetapi juga memanjakan mata. Dengan latar belakang Teknik Informatika, saya menjembatani logika kode dengan estetika desain.
              </p>
            </Card>

            <Card className="p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h2 className="text-5xl font-bold text-white mb-2">5<span className="text-purple-500">+</span></h2>
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-6">Years Experience</p>
              <div className="w-12 h-[1px] bg-slate-700 mb-6"></div>
              <h2 className="text-4xl font-bold text-white mb-2">50<span className="text-blue-500">+</span></h2>
              <p className="text-xs text-slate-400 uppercase tracking-widest">Projects Done</p>
            </Card>

            <Card className="p-6 flex items-center justify-between">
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

            <Card className="p-6 md:col-span-2">
              <h4 className="text-white font-bold mb-4">Core Stack</h4>
              <div className="flex flex-wrap gap-3">
                {['React', 'Tailwind', 'Node.js', 'Next.js', 'Figma'].map(tech => (
                  <span key={tech} className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-300 flex items-center gap-2">
                    <Code2 size={14} className="text-purple-400" /> {tech}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* --- EDUKASI & PENGALAMAN --- */}
        <section id="edukasi">
          <SectionHeading subtitle="Perjalanan" title="Edukasi & Pengalaman" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <Card key={idx} className="p-8 relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="absolute top-6 right-6 text-slate-700 group-hover:text-purple-500/20 transition-colors">
                  {exp.icon}
                </div>
                <div className="inline-block px-3 py-1 bg-purple-500/10 text-purple-400 text-xs font-semibold rounded-full mb-4">
                  {exp.year}
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                <p className="text-sm text-slate-500 mb-6">{exp.company}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{exp.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* --- SKILLS / TECH STACK --- */}
        <section id="skills">
          <SectionHeading subtitle="Tech Stack" title="Tools & Workflow" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILLS.map((skill, idx) => (
              <Card key={idx} className="p-6 flex items-start gap-4 hover:bg-slate-800/50 group cursor-default">
                <div className={`p-3 rounded-xl bg-slate-800 group-hover:scale-110 transition-transform ${skill.color}`}>
                  {skill.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">{skill.name}</h4>
                  <p className="text-sm text-slate-500">{skill.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* --- PROYEK (Bento Grid) --- */}
        <section id="proyek">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-purple-400 text-sm font-semibold tracking-wider uppercase mb-2 block">Portofolio</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Selected Works</h2>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
              Lihat Semua <ChevronRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px]">
            {/* Large Project Card */}
            <Card className="md:col-span-7 md:row-span-2 relative overflow-hidden group p-0">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" alt="Dashboard" className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent flex flex-col justify-end p-8">
                <span className="text-purple-400 text-xs font-bold mb-2 uppercase tracking-wider">E-Commerce</span>
                <h3 className="text-2xl font-bold text-white mb-2">Zenith Dashboard</h3>
                <p className="text-slate-300 text-sm max-w-md">Zenith adalah solusi dashboard analitik komprehensif yang dirancang untuk memudahkan pemantauan data real-time.</p>
              </div>
            </Card>

            {/* Top Right Project */}
            <Card className="md:col-span-5 md:row-span-1 p-0 relative overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" alt="Analytics" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-slate-900 to-transparent">
                 <h3 className="text-lg font-bold text-white">DataViz Platform</h3>
              </div>
            </Card>

            {/* Bottom Right Split */}
            <div className="md:col-span-5 md:row-span-1 grid grid-cols-2 gap-6">
               <Card className="p-0 relative overflow-hidden group flex items-center justify-center bg-gradient-to-br from-red-500/20 to-slate-900">
                  <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-lg group-hover:scale-110 transition-transform">N</div>
               </Card>
               <Card className="p-0 relative overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=500" alt="App" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
               </Card>
            </div>
          </div>
        </section>

        {/* --- TESTIMONIAL --- */}
        <section id="testimonial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Reviews List */}
            <div className="space-y-4">
              {REVIEWS.map((rev, idx) => (
                <Card key={idx} className="p-6 flex gap-4">
                  <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold ${rev.color}`}>
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">"{rev.text}"</p>
                    <h4 className="text-white font-semibold text-sm">{rev.name}</h4>
                    <p className="text-xs text-slate-500">{rev.role}</p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Review Form */}
            <Card className="p-8 sticky top-32">
              <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase mb-2 block">Testimonial</span>
              <h3 className="text-2xl font-bold text-white mb-8">Bagikan Pengalaman Anda</h3>
              
              <div className="mb-8 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-slate-400">LIVE PREVIEW</span>
                </div>
                <div className="flex gap-1 text-yellow-500 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-400 italic mb-4">"Ulasan Anda akan muncul di sini secara real-time..."</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs text-white">?</div>
                  <div>
                    <h5 className="text-sm font-bold text-white">Nama Anda</h5>
                    <p className="text-xs text-slate-500">Perusahaan</p>
                  </div>
                </div>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Nama Anda" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
                  <input type="text" placeholder="Perusahaan" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <textarea rows="4" placeholder="Tulis ulasan singkat..." className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors resize-none"></textarea>
                <button className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  Kirim Ulasan <Send size={16} />
                </button>
              </form>
            </Card>
          </div>
        </section>

        {/* --- KONTAK --- */}
        <section id="kontak">
          <SectionHeading subtitle="Hubungi Saya" title="Let's Connect" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Info Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <Card className="p-6 flex-1 flex flex-col justify-center group cursor-pointer hover:border-purple-500/50">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                    <Mail size={24} />
                  </div>
                  <ExternalLink size={20} className="text-slate-600 group-hover:text-purple-400 transition-colors" />
                </div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Email Resmi</p>
                <h4 className="text-lg font-bold text-white">hello@iqbaldev.com</h4>
              </Card>

              <Card className="p-6">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-4">
                  <MapPin size={20} />
                </div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Base Location</p>
                <h4 className="text-white font-bold">Jakarta, Indonesia</h4>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-6 flex flex-col items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all cursor-pointer">
                  <Linkedin size={28} className="mb-2" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </Card>
                <Card className="p-6 flex flex-col items-center justify-center text-slate-400 hover:text-green-400 hover:border-green-500/30 transition-all cursor-pointer">
                  <svg className="w-7 h-7 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.891-4.443 9.893-9.892.001-5.447-4.445-9.89-9.893-9.89-5.448 0-9.893 4.443-9.893 9.892 0 1.912.552 3.593 1.558 5.16l-.805 2.942 3.018-.797zm8.428-11.082c-.221-.442-1.018-.619-1.393-.805-.442-.221-2.618-1.293-3.024-1.44-.407-.146-.704-.221-1.001.221-.295.442-1.143 1.44-1.4 1.735-.258.295-.516.332-.958.111-.442-.221-1.868-.689-3.56-2.208-1.317-1.183-2.206-2.645-2.464-3.087-.258-.442-.028-.681.193-.902.199-.198.442-.516.663-.773.221-.258.295-.442.442-.737.147-.295.074-.553-.037-.773-.111-.221-1.001-2.414-1.371-3.303-.358-.863-.722-.746-1.001-.76-.258-.012-.554-.012-.849-.012-.295 0-.775.111-1.18.553-.406.442-1.549 1.511-1.549 3.685 0 2.174 1.586 4.276 1.807 4.57.221.295 3.118 4.764 7.556 6.68 1.056.456 1.88.729 2.524.933 1.061.336 2.025.288 2.784.175.852-.128 2.618-1.069 2.986-2.1.368-1.031.368-1.914.258-2.1-.111-.184-.406-.295-.848-.516z"/></svg>
                  <span className="text-sm font-medium">WhatsApp</span>
                </Card>
              </div>
            </div>

            {/* Form */}
            <Card className="lg:col-span-7 p-8">
              <div className="flex items-center gap-2 mb-8">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="ml-2 text-sm font-bold text-white">Send Message_</span>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Name</label>
                    <input type="text" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Email Address</label>
                    <input type="email" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Select Project Type</label>
                  <select className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors text-slate-300 appearance-none">
                    <option>Website Development</option>
                    <option>UI/UX Design</option>
                    <option>Mobile App</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Tell me about your project...</label>
                  <textarea rows="4" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors resize-none"></textarea>
                </div>
                <button className="px-8 py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-2">
                  Send Message <ChevronRight size={18} />
                </button>
              </form>
            </Card>
          </div>
        </section>

      </main>

      {/* --- FOOTER MAIN --- */}
      <footer className="relative border-t border-white/5 pt-32 pb-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <p className="text-sm text-slate-500 font-semibold tracking-wider uppercase mb-6">What's Next?</p>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
            Let's build something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">
              legendary together.
            </span>
          </h2>
          
          <a href="mailto:hello@iqbaldev.com" className="inline-flex items-center gap-3 text-2xl md:text-4xl text-slate-300 hover:text-white transition-colors border-b-2 border-slate-700 hover:border-purple-500 pb-2 mb-32">
            hello@iqbaldev.com <ExternalLink size={28} />
          </a>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-slate-800/50">
            <div className="flex gap-6 mb-4 md:mb-0 text-sm font-medium">
              <a href="#beranda" className="text-slate-400 hover:text-white">Beranda</a>
              <a href="#tentang" className="text-slate-400 hover:text-white">Tentang</a>
              <a href="#proyek" className="text-slate-400 hover:text-white">Proyek</a>
              <a href="#kontak" className="text-slate-400 hover:text-white">Kontak</a>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-white"><Github size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white"><Linkedin size={20} /></a>
              <div className="flex items-center gap-2 text-sm text-slate-500 ml-4">
                Local time: {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} WIB
                <span className="flex items-center gap-1.5 ml-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Online Status
                </span>
              </div>
            </div>
          </div>
          
          <p className="text-left text-xs text-slate-600 mt-8">
            © 2026 IqbalDev. Built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
      
      {/* Back to top button (Static representation) */}
      <a href="#beranda" className="fixed bottom-8 right-8 w-12 h-12 rounded-full border border-slate-700 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500 transition-all z-50 group">
        <svg className="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
      </a>

    </div>
  );
}

// Icon Helper untuk bagian About
function UserIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

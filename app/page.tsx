"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from "next-themes";
import { Mail, ExternalLink, Sun, Moon } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { FaLinkedin } from 'react-icons/fa';

// 匯入外部資料 (路徑根據你的專案結構調整)
import { timelineData, projects } from '../data/portfolioData';

// --- 通用 UI 區塊元件 ---
const Section = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`min-h-screen flex flex-col justify-center px-8 md:px-24 relative py-20 ${className}`}>
    {children}
  </section>
);

export default function Portfolio() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hoveredTimeline, setHoveredTimeline] = useState<number | null>(null);

  // 避免 Hydration Mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // 平滑捲動函數
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // 考慮到 fixed nav 的高度
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <main className="bg-[#F5F5F0] dark:bg-[#121212] text-[#2C2C2C] dark:text-[#E5E5E5] transition-colors duration-500 selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black font-sans">
      
      {/* 修正後的導覽列 (Top Bar) */}
      <nav className="fixed top-0 w-full flex flex-col md:flex-row justify-between items-center p-4 md:p-8 z-[100] bg-[#F5F5F0]/80 dark:bg-[#121212]/80 backdrop-blur-md border-b border-black/5 dark:border-white/5 transition-colors duration-500 gap-4 md:gap-0">
        <span className="font-bold tracking-tighter text-base">Dt22.</span>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 items-center text-[10px] md:text-xs uppercase tracking-[0.2em]">
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="opacity-40 hover:opacity-100 transition-opacity">About</a>
          <a href="#timeline" onClick={(e) => scrollToSection(e, 'timeline')} className="opacity-40 hover:opacity-100 transition-opacity">Experience</a>
          <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="opacity-40 hover:opacity-100 transition-opacity">Work</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="opacity-40 hover:opacity-100 transition-opacity">Contact</a>
          
          {/* 主題切換按鈕 */}
          {mounted && (
            <button 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <Section id="about" className="pt-40 md:pt-20">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 max-w-7xl mx-auto w-full">
          
          {/* 左側文字內容 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-xl order-2 md:order-1 text-left"
          >
            <h2 className="text-[10px] md:text-xs uppercase tracking-[0.3em] mb-4 md:mb-6 opacity-50 font-medium">
              Fullstack Developer based in Taipei
            </h2>

            <h1 className="text-4xl md:text-8xl font-light mb-6 md:mb-8 tracking-tighter leading-none">
              SHING-YUAN <br className="hidden md:block" /> WANG
            </h1>

            <div className="text-sm md:text-lg leading-relaxed opacity-80 border-l-2 border-black/10 dark:border-white/10 pl-6 space-y-4 transition-colors duration-500">
              <p>
                Master's student <strong>@ NTU CSIE</strong>
              </p>
              <p>
                Focusing on 
                <span className="font-semibold"> Computer Vision </span> 
                and 
                <span className="font-semibold"> High-Performance Computing</span>.
                Experienced in building RAG pipelines, AI Agents, and scalable backend services.
              </p>
            </div>
          </motion.div>

          {/* 右側個人頭貼 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative w-48 h-48 md:w-80 md:h-80 order-1 md:order-2"
          >
            <div className="absolute inset-0 border border-black/5 dark:border-white/5 rounded-2xl rotate-3 -z-10 translate-x-2 translate-y-2 hidden md:block"></div>
            <div className="w-full h-full overflow-hidden rounded-2xl shadow-xl md:shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 relative">
              <Image 
                src="/avatar_v2.jpg" 
                alt="Shing-Yuan Wang"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Timeline Section */}
      <Section id="timeline" className="bg-black/[0.02] dark:bg-white/[0.02] transition-colors duration-500">
        <div className="max-w-7xl mx-auto w-full">
          <h3 className="text-4xl md:text-5xl font-light my-20 md:my-40 tracking-tight text-center md:text-left">Journey</h3>
          
          <div className="relative py-20 md:py-60">
            {/* 時間軸主線 */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-black/10 dark:bg-white/10 -translate-y-1/2 hidden md:block transition-colors duration-500"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-24 md:gap-0 relative">
              {timelineData.map((item, i) => (
                <div 
                  key={i} 
                  className="relative flex flex-col items-center group cursor-help md:w-1/5"
                  onMouseEnter={() => setHoveredTimeline(i)}
                  onMouseLeave={() => setHoveredTimeline(null)}
                >
                  <div className={`flex flex-col items-center md:absolute ${
                    i % 2 === 0 ? "md:bottom-12" : "md:top-12"
                  }`}>
                    <div className={`text-center flex flex-col ${i % 2 !== 0 ? "md:flex-col" : "md:flex-col-reverse"}`}>
                      <p className="text-[10px] md:text-[11px] opacity-40 uppercase tracking-widest mb-1 md:mb-0 md:mt-2">{item.subtitle}</p>
                      <h4 className="text-base md:text-lg font-bold tracking-tighter">{item.title}</h4>
                    </div>
                  </div>

                  <div className="w-4 h-4 bg-black dark:bg-white rounded-full relative z-10 transition-all group-hover:scale-125 shadow-xl"></div>
                  
                  <AnimatePresence>
                    {hoveredTimeline === i && (
                      <motion.div 
                        initial={{ opacity: 0, y: i % 2 === 0 ? -10 : 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: i % 2 === 0 ? -10 : 10 }}
                        className={`absolute left-1/2 -translate-x-1/2 w-64 md:w-80 p-6 bg-white dark:bg-[#1E1E1E] shadow-2xl rounded-xl z-50 text-[12px] leading-relaxed border border-black/5 dark:border-white/5 ${
                          i % 2 === 0 ? "bottom-24" : "top-24"
                        }`}
                      >
                        {item.detail}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Work Section */}
      <Section id="projects">
        <div className="max-w-7xl mx-auto w-full">
          <h3 className="text-2xl md:text-3xl font-light mb-16 tracking-tight">Selected Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {projects.map((p, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group flex flex-col bg-white dark:bg-white/[0.03] border border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-500 hover:shadow-2xl"
              >
                <div className="relative h-48 w-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                  <Image 
                    src={p.image} 
                    alt={p.title} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                </div>

                <div className="p-8">
                  <span className="text-[10px] opacity-30 font-mono tracking-tighter">PROJECT_0{i+1}</span>
                  <h4 className="text-xl mb-3 mt-2 flex items-center justify-between font-medium tracking-tight">
                    {p.title} <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-all" />
                  </h4>
                  <p className="text-xs opacity-60 leading-relaxed mb-6 h-10">{p.desc}</p>
                  <div className="pt-4 border-t border-black/5 dark:border-white/5 text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                    {p.tech}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <h3 className="text-4xl md:text-6xl font-light tracking-tighter leading-none">
            Contact
          </h3>
          <div className="flex gap-12 justify-center pt-8">
            <a href="mailto:sindistant@gmail.com" className="opacity-30 hover:opacity-100 transition-all hover:-translate-y-1"><Mail size={28}/></a>
            <a href="https://github.com/distant22" target="_blank" className="opacity-30 hover:opacity-100 transition-all hover:-translate-y-1"><SiGithub size={28}/></a>
            <a href="https://www.linkedin.com/in/dt22steven" target="_blank" className="opacity-30 hover:opacity-100 transition-all hover:-translate-y-1"><FaLinkedin size={28}/></a>
          </div>
          <div className="pt-32">
            <p className="text-[10px] opacity-20 uppercase tracking-[0.4em]">© 2026 Shing-Yuan Wang — Built with Next.js</p>
          </div>
        </motion.div>
      </Section>

    </main>
  );
}
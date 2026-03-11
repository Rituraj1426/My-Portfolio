import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Download } from 'lucide-react';

export default function Hero({ data }: { data: any }) {
  const handleScroll = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownload = () => {
    // In a real app, this would trigger a PDF download
    alert("Downloading resume...");
  };

  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-20 text-center z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-indigo-300 uppercase border rounded-full border-indigo-500/30 bg-indigo-500/10 backdrop-blur-sm"
        >
          {data.title}
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-6 text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl lg:text-8xl bg-clip-text bg-gradient-to-r from-white to-slate-400"
        >
          {data.name}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="max-w-2xl mx-auto mb-10 text-lg leading-relaxed text-slate-300 sm:text-xl"
        >
          {data.summary}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button 
            onClick={handleScroll}
            className="flex items-center justify-center w-full gap-2 px-8 py-4 text-sm font-semibold text-white transition-all rounded-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
          >
            View Experience
            <ArrowDown className="w-4 h-4" />
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center justify-center w-full gap-2 px-8 py-4 text-sm font-semibold text-white transition-all border rounded-full sm:w-auto border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-700 hover:border-slate-600"
          >
            Download Resume
            <Download className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

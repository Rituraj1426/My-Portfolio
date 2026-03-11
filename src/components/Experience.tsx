import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Briefcase } from 'lucide-react';

export default function Experience({ data }: { data: any[] }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
            <Briefcase className="w-6 h-6 text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Professional Experience</h2>
        </div>

        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {data.map((job, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 text-indigo-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                </div>
                
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-1">
                  <div 
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md ${isExpanded ? 'bg-slate-800/80 border-indigo-500/50 shadow-[0_0_30px_rgba(79,70,229,0.15)]' : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'}`}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-white">{job.role}</h3>
                        <div className="text-indigo-400 font-medium mt-1">{job.company}</div>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="p-1 rounded-full bg-slate-800 text-slate-400"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-sm text-slate-400 mb-4">
                      <span className="px-2 py-1 rounded-md bg-slate-800/80 border border-slate-700/50">{job.dates}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-3 mt-4 pt-4 border-t border-slate-700/50">
                            {job.bullets.map((bullet: string, i: number) => (
                              <li key={i} className="flex gap-3 text-slate-300 leading-relaxed text-sm">
                                <span className="text-indigo-500 mt-1.5 shrink-0">▹</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

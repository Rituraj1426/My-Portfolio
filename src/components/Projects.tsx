import React from 'react';
import { motion } from 'motion/react';
import { FolderGit2, Github, ExternalLink } from 'lucide-react';

export default function Projects({ data }: { data: any[] }) {
  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
            <FolderGit2 className="w-6 h-6 text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Featured Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all duration-500 backdrop-blur-md overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                    <FolderGit2 className="w-6 h-6" />
                  </div>
                  <div className="flex gap-3">
                    {project.links.map((link: any, i: number) => (
                      <a 
                        key={i} 
                        href={link.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-indigo-500 transition-colors"
                        aria-label={link.name}
                      >
                        {link.name.toLowerCase() === 'github' ? <Github className="w-5 h-5" /> : <ExternalLink className="w-5 h-5" />}
                      </a>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">{project.title}</h3>
                
                <div className="space-y-3 mb-8">
                  {project.bullets.map((bullet: string, i: number) => (
                    <p key={i} className="text-slate-400 text-sm leading-relaxed">
                      {bullet}
                    </p>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-6 border-t border-slate-800">
                <div className="flex flex-wrap gap-2">
                  {project.stack.split(', ').map((tech: string, i: number) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

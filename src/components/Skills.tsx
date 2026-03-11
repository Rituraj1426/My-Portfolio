import React from 'react';
import { motion } from 'motion/react';
import { Code2, Database, Cloud, Users } from 'lucide-react';

export default function Skills({ data }: { data: any[] }) {
  const getIcon = (category: string) => {
    if (category.includes('Cloud')) return <Cloud className="w-5 h-5" />;
    if (category.includes('SQL') || category.includes('Snowflake')) return <Database className="w-5 h-5" />;
    if (category.includes('Soft')) return <Users className="w-5 h-5" />;
    return <Code2 className="w-5 h-5" />;
  };

  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
            <Code2 className="w-6 h-6 text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Technical Expertise</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-md hover:border-indigo-500/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-slate-800 text-indigo-400">
                  {getIcon(skillGroup.category)}
                </div>
                <h3 className="text-xl font-bold text-white">{skillGroup.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item: string, i: number) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-700 hover:text-white transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

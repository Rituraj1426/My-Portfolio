import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';

export default function Education({ education, certifications }: { education: any[], certifications: string[] }) {
  return (
    <section id="education" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
              <GraduationCap className="w-6 h-6 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Education</h2>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-md"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <span className="px-3 py-1 text-xs font-medium text-slate-300 bg-slate-800 rounded-full shrink-0">
                    {edu.dates}
                  </span>
                </div>
                <div className="text-indigo-400 font-medium mb-1">{edu.institution}</div>
                <div className="text-slate-400 text-sm">{edu.location}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
              <Award className="w-6 h-6 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Certifications</h2>
          </div>

          <div className="space-y-4">
            {certifications.map((cert, index) => {
              // Split "Microsoft Certified: Azure AI Fundamentals (AI-900)" into parts
              const parts = cert.split(': ');
              const issuer = parts.length > 1 ? parts[0] : 'Certification';
              const title = parts.length > 1 ? parts[1] : cert;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-md hover:border-indigo-500/30 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0 mt-1">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">{issuer}</div>
                    <div className="text-base font-medium text-white leading-tight">{title}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

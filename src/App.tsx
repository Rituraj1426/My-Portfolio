/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Splash from './components/Splash';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import resumeData from './data/resume.json';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30">
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <AnimatedBackground />
          <Navbar />
          
          <main>
            <Hero data={resumeData.basics} />
            <Experience data={resumeData.experience} />
            <Projects data={resumeData.projects} />
            <Skills data={resumeData.skills} />
            <Education 
              education={resumeData.education} 
              certifications={resumeData.certifications} 
            />
          </main>

          <footer className="relative z-10 py-12 mt-24 border-t border-slate-800/50 bg-slate-950/50 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-slate-400 text-sm">
                © {new Date().getFullYear()} {resumeData.basics.name}. All rights reserved.
              </div>
              
              <div className="flex items-center gap-4">
                <a 
                  href={`mailto:${resumeData.basics.email}`}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-indigo-500 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                {resumeData.basics.links.map((link, i) => (
                  <a 
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-indigo-500 transition-colors"
                    aria-label={link.name}
                  >
                    {link.name.toLowerCase() === 'linkedin' && <Linkedin className="w-5 h-5" />}
                    {link.name.toLowerCase() === 'github' && <Github className="w-5 h-5" />}
                  </a>
                ))}
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

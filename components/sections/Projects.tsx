'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '@/data/projects';

export default function Projects() {
  const [filter, setFilter] = useState<'All' | 'Full Stack' | 'Frontend' | 'AI'>('All');

  const filteredProjects = projects.filter(p => 
    filter === 'All' ? true : p.category === filter
  );

  const categories: ('All' | 'Full Stack' | 'Frontend' | 'AI')[] = ['All', 'Full Stack', 'Frontend', 'AI'];

  return (
    <SectionWrapper id="projects">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-block px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full mb-6">
          <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest">Portfolio</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-syne font-extrabold mb-8">Featured Projects</h2>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 bg-bg-tertiary p-2 rounded-full border border-border-subtle">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                filter === cat 
                  ? 'bg-accent-cyan text-bg-primary shadow-[var(--glow-cyan)]' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              data-cursor="hover"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-20 text-center">
        <p className="text-text-muted text-sm mb-6">Want to see more of my code?</p>
        <a 
          href="https://github.com/imvikrammaurya" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 group transition-all"
          data-cursor="hover"
        >
          <span className="text-accent-cyan font-bold border-b border-accent-cyan/30 group-hover:border-accent-cyan transition-all">
            Explore All Repositories on GitHub
          </span>
          <span className="text-accent-cyan group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </div>
    </SectionWrapper>
  );
}

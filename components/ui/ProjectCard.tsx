'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Project } from '@/types';
import { Github, ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = (mouseX / width - 0.5) * 200;
    const yPct = (mouseY / height - 0.5) * 200;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-bg-tertiary rounded-2xl overflow-hidden border border-border-subtle transition-all duration-500 hover:border-accent-cyan/50 h-full flex flex-col"
    >
      {/* Top gradient border */}
      <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-right ${project.gradient}`} />
      
      {/* Shine overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
      />

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <span className="text-xs font-bold text-accent-cyan tracking-wider uppercase">{project.category}</span>
          <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${project.status === 'live' ? 'bg-accent-green/20 text-accent-green' : 'bg-orange-500/20 text-orange-400'}`}>
            {project.status === 'live' ? 'Live' : 'In Progress'}
          </div>
        </div>

        <h3 className="text-2xl font-syne font-bold mb-1 text-text-primary">{project.title}</h3>
        <p className="text-sm text-text-secondary font-medium mb-4">{project.subtitle}</p>
        <p className="text-xs text-text-muted leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((item) => (
              <span key={item} className="text-[10px] px-2 py-1 rounded bg-bg-secondary text-text-secondary border border-border-subtle">
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {project.liveUrl && (
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent-cyan hover:text-white transition-colors flex items-center gap-1 text-xs font-bold"
                data-cursor="hover"
              >
                Live Demo <ExternalLink size={14} />
              </a>
            )}
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-white transition-colors flex items-center gap-1 text-xs font-bold"
              data-cursor="hover"
            >
              GitHub <Github size={14} />
            </a>
          </div>
        </div>
      </div>

      {project.featured && (
        <div className="absolute -right-8 top-6 rotate-45 bg-accent-cyan text-bg-primary text-[10px] font-bold px-10 py-1 shadow-lg">
          FEATURED
        </div>
      )}
    </motion.div>
  );
}

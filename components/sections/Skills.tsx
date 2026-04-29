'use client';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import { skills } from '@/data/skills';

export default function Skills() {
  return (
    <div className="bg-bg-secondary py-20" id="skills">
      <SectionWrapper>
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-block px-3 py-1 bg-accent-violet/10 border border-accent-violet/20 rounded-full mb-6">
            <span className="text-[10px] font-bold text-accent-violet uppercase tracking-widest">Mastery</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-syne font-extrabold mb-4">Tech Stack & Expertise</h2>
          <p className="text-text-secondary max-w-2xl">A curated list of tools and technologies I use to bring ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}

function SkillCard({ skill }: { skill: typeof skills[0] }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const colorMap = {
    cyan: 'rgba(0, 212, 255, 0.1)',
    violet: 'rgba(123, 97, 255, 0.1)',
    green: 'rgba(0, 255, 136, 0.1)',
    orange: 'rgba(255, 123, 0, 0.1)',
    ai: 'rgba(123, 97, 255, 0.15)',
    muted: 'rgba(139, 165, 181, 0.1)',
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -6 }}
      className="group relative bg-bg-tertiary border border-border-subtle rounded-2xl p-8 transition-colors hover:border-border-strong overflow-hidden"
    >
      {/* Cursor Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              350px circle at ${mouseX}px ${mouseY}px,
              ${colorMap[skill.color]},
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="text-3xl bg-bg-secondary w-12 h-12 rounded-xl flex items-center justify-center border border-border-subtle">
            {skill.icon}
          </div>
          {skill.badge && (
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-accent-violet/20 text-accent-violet animate-pulse border border-accent-violet/10">
              {skill.badge}
            </span>
          )}
        </div>

        <h3 className="text-xl font-syne font-bold mb-4 text-text-primary">{skill.category}</h3>
        
        <div className="flex flex-wrap gap-2">
          {skill.tags.map(tag => (
            <span 
              key={tag} 
              className={`text-[10px] font-bold px-2 py-1 rounded transition-all duration-300 ${
                skill.color === 'cyan' ? 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20' :
                skill.color === 'violet' ? 'bg-accent-violet/10 text-accent-violet border-accent-violet/20' :
                skill.color === 'green' ? 'bg-accent-green/10 text-accent-green border-accent-green/20' :
                'bg-bg-secondary text-text-muted border-border-subtle'
              } border`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

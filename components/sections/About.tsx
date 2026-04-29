'use client';
import { motion } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import { Github, Linkedin, Twitter, Target, Rocket, Bot, Globe } from 'lucide-react';

export default function About() {
  const highlights = [
    { icon: <Target className="text-accent-cyan" />, title: 'Problem-First Thinking', desc: 'Focusing on the "why" before the "how" to build meaningful software.' },
    { icon: <Rocket className="text-accent-violet" />, title: 'Ships Fast, Learns Faster', desc: 'Passionate about rapid deployment and continuous skill acquisition.' },
    { icon: <Bot className="text-accent-green" />, title: 'Building with AI', desc: 'Integrating LLMs and intelligent agents into modern web products.' },
    { icon: <Globe className="text-accent-cyan" />, title: 'Full Stack, End-to-End', desc: 'Managing the entire lifecycle from architecture to production.' },
  ];

  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Avatar Card */}
        <div className="relative group">
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-card rounded-3xl p-8 border border-border-default relative z-10"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full border-2 border-accent-cyan/30 p-2 mb-6 group-hover:border-accent-cyan transition-colors">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 flex items-center justify-center text-5xl font-syne font-extrabold text-accent-cyan">
                  VM
                </div>
              </div>
              <h3 className="text-2xl font-syne font-bold mb-1">Vikram Maurya</h3>
              <p className="text-text-secondary mb-4">Full Stack Developer & AI Learner</p>
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-green/10 border border-accent-green/20 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-accent-green" />
                <span className="text-[10px] font-bold text-accent-green uppercase">Available for work</span>
              </div>

              <div className="w-full h-[1px] bg-border-subtle mb-6" />
              
              <div className="text-left w-full space-y-4 mb-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-text-muted font-bold">Currently learning:</span>
                  <div className="flex flex-wrap gap-2">
                    {['LangChain', 'RAG', 'OpenAI'].map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 rounded bg-bg-secondary text-accent-cyan border border-accent-cyan/10 ring-1 ring-accent-cyan/5">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {[Github, Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="p-2 rounded-lg bg-bg-secondary hover:bg-bg-tertiary transition-colors text-text-muted hover:text-accent-cyan" data-cursor="hover">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
          {/* Background Glow */}
          <div className="absolute -inset-4 bg-accent-cyan/5 blur-2xl rounded-3xl -z-10 group-hover:bg-accent-cyan/10 transition-colors" />
        </div>

        {/* Right Bio & Highlights */}
        <div className="flex flex-col">
          <div className="inline-block px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full mb-8 w-fit">
            <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest">About Me</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-syne font-extrabold mb-8 leading-tight">
            Engineering the future of <span className="text-accent-cyan">intelligent web.</span>
          </h2>
          
          <p className="text-text-secondary text-lg mb-8 leading-relaxed">
            I&apos;m Vikram Maurya — known as Tonny among friends. A Full Stack Developer with 2+ years of freelance experience, specializing in MERN and Next.js. I build real-world products that solve real problems. 
          </p>
          <p className="text-text-secondary text-lg mb-12 leading-relaxed">
             I&apos;m now diving into AI Engineering — not just using AI tools, but understanding how to engineer intelligent systems from the ground up. My approach: understand the business goal first, then engineer a solution that&apos;s clean, scalable, and actually ships.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 5 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-bg-secondary border border-border-subtle flex-shrink-0 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-text-primary font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-text-muted text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

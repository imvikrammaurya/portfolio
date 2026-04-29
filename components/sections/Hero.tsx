'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import GlowButton from '../ui/GlowButton';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

import Counter from '../ui/Counter';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const fullText = "Full Stack Developer & Aspiring AI Engineer";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const name = "VIKRAM MAURYA";
  const nameLetters = name.split("");

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-bg-primary">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-10" 
          style={{ backgroundImage: 'radial-gradient(circle, #00D4FF 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
        />
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-accent-cyan/10 blur-[120px] rounded-full animate-glow-pulse" />
        <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-accent-violet/10 blur-[120px] rounded-full animate-glow-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Column Content */}
        <div className="flex flex-col items-start text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent-green/10 border border-accent-green/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className="text-[10px] font-bold text-accent-green uppercase tracking-wider">Open to Work — Available for Projects</span>
          </motion.div>

          <h1 className="font-syne font-extrabold mb-6 flex flex-wrap leading-tight text-[clamp(2.5rem,8vw,5.5rem)]">
            {nameLetters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                className={letter === " " ? "mr-4" : ""}
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <div className="h-8 mb-6">
            <p className="text-xl md:text-2xl font-dm text-accent-cyan font-medium border-r-2 border-accent-cyan w-fit overflow-hidden whitespace-nowrap animate-typing">
              {typedText}
            </p>
          </div>

          <p className="text-text-secondary text-lg mb-10 max-w-lg leading-relaxed">
            Building scalable web applications and intelligent AI-powered systems. Specialized in the MERN stack and Next.js, now bridging the gap between web and AI.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <GlowButton variant="primary" onClick={() => window.location.href = '#projects'}>
              View My Work
            </GlowButton>
            <GlowButton variant="outline">
              Download CV
            </GlowButton>
          </div>

          <div className="flex gap-6 items-center">
            {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="text-text-muted hover:text-accent-cyan transition-colors"
                data-cursor="hover"
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Column Visual */}
        <div className="relative order-1 lg:order-2 flex justify-center">
          <motion.div
            initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative w-full max-w-md aspect-square lg:aspect-auto h-auto lg:h-[450px]"
          >
            {/* Glass Code Card */}
            <div className="absolute inset-0 bg-bg-tertiary rounded-2xl border border-border-default shadow-2xl overflow-hidden glass-card animate-float">
              {/* Card Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-bg-secondary border-b border-border-subtle">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <div className="ml-2 text-[10px] text-text-muted font-mono">vikram.config.ts</div>
              </div>
              
              {/* Card Content */}
              <div className="p-6 font-mono text-sm leading-relaxed whitespace-pre">
                <div className="text-accent-violet">const</div> <div className="text-accent-cyan inline">developer</div> = {'{'}
                {'\n'}  <div className="text-text-secondary inline">name:</div> <div className="text-accent-green inline">&quot;Vikram Maurya&quot;</div>,
                {'\n'}  <div className="text-text-secondary inline">role:</div> <div className="text-accent-green inline">&quot;Full Stack + AI&quot;</div>,
                {'\n'}  <div className="text-text-secondary inline">stack:</div> [&apos;<div className="text-accent-cyan inline">Next.js</div>&apos;, &apos;<div className="text-accent-cyan inline">Node</div>&apos;, &apos;<div className="text-accent-cyan inline">MongoDB</div>&apos;],
                {'\n'}  <div className="text-text-secondary inline">learning:</div> [&apos;<div className="text-accent-cyan inline">LLMs</div>&apos;, &apos;<div className="text-accent-cyan inline">RAG</div>&apos;, &apos;<div className="text-accent-cyan inline">Agents</div>&apos;],
                {'\n'}  <div className="text-text-secondary inline">available:</div> <div className="text-accent-green font-bold animate-pulse inline">true</div>
                {'\n'}{'}'}
              </div>
            </div>
          </motion.div>

          {/* Decorative shapes behind card */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-accent-violet/20 blur-[80px] rounded-full animate-pulse" />
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 w-full bg-bg-secondary/50 backdrop-blur-md border-t border-border-subtle py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Experience', value: '2+', suffix: 'Years' },
            { label: 'Projects Built', value: '15+', suffix: 'Built' },
            { label: 'Happy Clients', value: '10+', suffix: 'Clients' },
            { label: 'Coffee Cups', value: '∞', suffix: 'Coffee' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + i * 0.1 }}
              viewport={{ once: true }}
              className="text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              <div className="text-3xl font-syne font-extrabold text-white mb-1">
                {stat.value === '∞' ? '∞' : <Counter value={stat.value} />}
              </div>
              <div className="text-xs font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

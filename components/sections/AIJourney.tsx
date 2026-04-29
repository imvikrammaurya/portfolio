'use client';
import { motion } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import { Brain } from 'lucide-react';

export default function AIJourney() {
  const phases = [
    {
      id: 1,
      name: 'PHASE 1',
      title: 'Python for AI · Prompt Engineering · OpenAI API',
      status: 'DONE',
      progress: 100,
      color: 'bg-accent-green',
      statusColor: 'text-accent-green bg-accent-green/10',
    },
    {
      id: 2,
      name: 'PHASE 2',
      title: 'LangChain · RAG Pipelines · Vector Databases',
      status: 'IN PROGRESS',
      progress: 60,
      color: 'bg-accent-cyan',
      statusColor: 'text-accent-cyan bg-accent-cyan/10',
    },
    {
      id: 3,
      name: 'PHASE 3',
      title: 'Fine-tuning · AI Agents · Voice Systems',
      status: 'PLANNED',
      progress: 0,
      color: 'bg-text-muted/30',
      statusColor: 'text-text-muted bg-text-muted/10',
    },
    {
      id: 4,
      name: 'PHASE 4',
      title: 'Building Production AI Products',
      status: 'PLANNED',
      progress: 0,
      color: 'bg-text-muted/30',
      statusColor: 'text-text-muted bg-text-muted/10',
    },
  ];

  const codeSnippet = `const ai = new Agent({ vision: "Build the Future", stack: ["LLMs", "RAG", "Python"], goal: "Autonomous Intelligence" }); for (let discovery of potential) { innovation.scale(discovery); } `.repeat(20);

  return (
    <div className="bg-bg-primary py-24 relative overflow-hidden" id="ai-journey">
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Visual */}
          <div className="relative group order-2 lg:order-1">
            {/* Decorative Dots */}
            <div className="absolute -top-12 left-0 flex gap-4">
              <div className="w-3 h-3 rounded-full bg-text-muted/30" />
              <div className="w-3 h-3 rounded-full bg-accent-cyan shadow-[0_0_10px_var(--color-accent-cyan)]" />
            </div>

            {/* Code Background Overlay */}
            <div className="absolute inset-0 opacity-[0.03] font-mono text-[10px] leading-relaxed overflow-hidden select-none pointer-events-none">
              {codeSnippet}
            </div>

            {/* Brain Icon with Glow */}
            <div className="relative flex items-center justify-center py-20">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  filter: [
                    'drop-shadow(0 0 20px rgba(0, 255, 136, 0.2))',
                    'drop-shadow(0 0 40px rgba(0, 255, 136, 0.4))',
                    'drop-shadow(0 0 20px rgba(0, 255, 136, 0.2))'
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-accent-green"
              >
                <Brain size={200} strokeWidth={1.5} />
              </motion.div>
              
              {/* Extra radial glow */}
              <div className="absolute inset-0 bg-accent-green/5 blur-[120px] rounded-full" />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="flex flex-col order-1 lg:order-2">
            <div className="mb-6">
              <span className="text-[10px] font-bold text-accent-green uppercase tracking-[0.3em]">Future Forward</span>
              <h2 className="text-5xl md:text-6xl font-syne font-extrabold text-text-primary leading-[1.1] mt-4">
                My AI <br />
                Engineering <br />
                <span className="text-accent-green">Roadmap</span>
              </h2>
            </div>

            {/* Roadmap List */}
            <div className="flex flex-col gap-12 mt-12 mb-16">
              {phases.map((phase) => (
                <div key={phase.id} className="relative">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{phase.name}</span>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded ${phase.statusColor} uppercase tracking-wider`}>
                      {phase.status}
                    </span>
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-syne font-bold text-text-primary mb-6">
                    {phase.title}
                  </h3>

                  {/* Linear Progress Bar */}
                  <div className="relative w-full h-[2px] bg-white/5 rounded-full">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${phase.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className={`absolute top-0 left-0 h-full rounded-full ${phase.color}`}
                      style={{ 
                        boxShadow: phase.progress > 0 ? `0 0 10px currentColor` : 'none'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Quote Box */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-2xl bg-bg-secondary/30 border-l-[3px] border-accent-green glass-card"
            >
              <p className="text-text-secondary italic text-lg text-center font-medium">
                &quot;The goal isn&apos;t to replace intelligence — it&apos;s to engineer it.&quot;
              </p>
            </motion.div>
          </div>

        </div>
      </SectionWrapper>
    </div>
  );
}

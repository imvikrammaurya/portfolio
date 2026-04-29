'use client';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useRef } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { timelineEvents } from '@/data/timeline';
import { Lightbulb, PenTool, Settings, Search, Sparkles, LucideProps } from 'lucide-react';

const icons: Record<string, React.ComponentType<LucideProps>> = {
  Lightbulb,
  PenTool,
  Settings,
  Search,
  Sparkles
};

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionWrapper id="timeline">
      <div className="flex flex-col items-center text-center mb-32">
        <div className="inline-block px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full mb-6">
          <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest">The Journey</span>
        </div>
        <h2 className="text-5xl md:text-6xl font-syne font-extrabold text-text-primary tracking-tight">
          My Dev <span className="text-accent-cyan">Odyssey</span>
        </h2>
      </div>

      <div ref={containerRef} className="relative max-w-6xl mx-auto px-4 min-h-[1200px]">
        {/* Winding Path SVG (Desktop) */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          <svg width="100%" height="100%" viewBox="0 0 1000 1200" fill="none" preserveAspectRatio="none">
            <motion.path
              d="M 500 50 C 800 50, 800 250, 500 250 S 200 450, 500 450 S 800 650, 500 650 S 200 850, 500 850 S 800 1050, 500 1050"
              stroke="var(--color-border-subtle)"
              strokeWidth="2"
              strokeDasharray="10 10"
            />
            <motion.path
              d="M 500 50 C 800 50, 800 250, 500 250 S 200 450, 500 450 S 800 650, 500 650 S 200 850, 500 850 S 800 1050, 500 1050"
              stroke="var(--color-accent-cyan)"
              strokeWidth="3"
              style={{ pathLength }}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Mobile Connector Line */}
        <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-border-subtle lg:hidden">
          <motion.div 
            className="w-full bg-accent-cyan origin-top shadow-[0_0_15px_var(--color-accent-cyan)]"
            style={{ scaleY: pathLength }}
          />
        </div>

        <div className="relative flex flex-col gap-32">
          {timelineEvents.map((event, index) => (
            <TimelineStep 
              key={index} 
              event={event} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function TimelineStep({ event, index }: { event: any, index: number }) {
  const isEven = index % 2 === 0;
  const Icon = icons[event.iconName] || Lightbulb;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const getDesktopStyle = () => {
    switch(index) {
      case 0: return 'lg:left-[45%]';
      case 1: return 'lg:left-[65%] lg:mt-[-50px]';
      case 2: return 'lg:left-[25%] lg:mt-[50px]';
      case 3: return 'lg:left-[60%] lg:mt-[-20px]';
      case 4: return 'lg:left-[35%] lg:mt-[40px]';
      default: return 'lg:left-[45%]';
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`relative flex flex-col lg:w-[350px] lg:absolute ${getDesktopStyle()}`}
      style={{
        top: `${index * 250}px`
      }}
    >
      {/* Mobile/Alignment Wrapper */}
      <div className={`flex items-start lg:flex-col gap-6 pl-16 lg:pl-0`}>
        
        {/* Step Indicator Dot (on desktop, visually connects to line) */}
        <div className="absolute left-[8.5px] lg:left-1/2 lg:-translate-x-1/2 top-4 lg:-top-12 z-20">
          <motion.div 
            className="w-8 h-8 rounded-full bg-bg-primary border-2 border-accent-cyan flex items-center justify-center shadow-[0_0_20px_rgba(0,212,255,0.3)]"
            animate={isInView ? { scale: [0, 1.2, 1] } : { scale: 0 }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-accent-cyan" />
          </motion.div>
        </div>

        {/* Content Card */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xl lg:text-3xl font-syne font-black text-white/20 tracking-tighter">
              {event.step}
            </span>
            <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan border border-accent-cyan/20">
              <Icon size={24} />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-[0.2em] mb-1">
                {event.date}
              </span>
              <h3 className="text-xl lg:text-2xl font-syne font-bold text-text-primary leading-tight">
                {event.title}
              </h3>
            </div>
            <p className="text-text-secondary text-sm lg:text-base leading-relaxed">
              {event.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

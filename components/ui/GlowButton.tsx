'use client';
import { motion, useSpring, useTransform, useMotionValue } from 'motion/react';
import { ReactNode, useRef } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function GlowButton({ children, className, onClick, type = 'button', variant = 'primary' }: GlowButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15 };
  const tx = useSpring(x, springConfig);
  const ty = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Max movement: 8px
    x.set(distanceX * 0.1);
    y.set(distanceY * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variants = {
    primary: "bg-accent-cyan text-bg-primary font-bold shadow-[var(--glow-cyan)]",
    secondary: "bg-accent-violet text-text-primary font-bold shadow-[var(--glow-violet)]",
    outline: "border border-accent-cyan text-accent-cyan bg-transparent",
  };

  return (
    <motion.button
      ref={btnRef}
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: tx, y: ty }}
      className={`relative px-8 py-3 rounded-full transition-all duration-300 group overflow-hidden ${variants[variant]} ${className}`}
      data-cursor="hover"
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      
      {/* Rotating border animation for primary/secondary */}
      {variant !== 'outline' && (
        <div className="absolute inset-x-[-50%] inset-y-[-50%] animate-border-rotate bg-[conic-gradient(from_0deg,transparent_20%,var(--color-text-primary)_50%,transparent_80%)] opacity-20 pointer-events-none" />
      )}
    </motion.button>
  );
}

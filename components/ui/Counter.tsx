'use client';
import { motion, useSpring, useTransform, useInView } from 'motion/react';
import { useEffect, useRef } from 'react';

export default function Counter({ value }: { value: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  
  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => {
    const formatted = Math.floor(current);
    if (value.includes('+')) return `${formatted}+`;
    if (value.includes('%')) return `${formatted}%`;
    return formatted;
  });

  useEffect(() => {
    if (inView) {
      spring.set(numericValue);
    }
  }, [inView, spring, numericValue]);

  return <motion.span ref={ref}>{display as any}</motion.span>;
}

'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          className="fixed inset-0 z-[9999] bg-bg-primary flex items-center justify-center"
        >
          <div className="relative">
            <svg width="120" height="120" viewBox="0 0 100 100">
              <motion.path
                d="M20,20 L50,80 L80,20"
                fill="none"
                stroke="#00D4FF"
                strokeWidth="4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.circle
                cx="80"
                cy="80"
                r="4"
                fill="#00D4FF"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-center font-syne font-bold tracking-widest text-accent-cyan"
            >
              VM.
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

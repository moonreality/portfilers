import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 300);
          return 100;
        }
        return prev + Math.random() * 18;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'var(--bg)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          {/* Ambient orbs */}
          <div className="orb w-96 h-96 opacity-10" style={{ background: 'var(--mint)', top: '10%', left: '5%' }} />
          <div className="orb w-64 h-64 opacity-10" style={{ background: 'var(--violet)', bottom: '10%', right: '5%', animationDelay: '3s' }} />

          {/* Logo mark */}
          <motion.div
            className="mb-10"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path
                d="M32 4L58 18V46L32 60L6 46V18L32 4Z"
                stroke="url(#lg)"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
              <motion.text
                x="50%"
                y="55%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="url(#lg)"
                fontSize="22"
                fontFamily="Syne, sans-serif"
                fontWeight="800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                AC
              </motion.text>
              <defs>
                <linearGradient id="lg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00ffa3" />
                  <stop offset="1" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="w-48 h-[2px] rounded-full overflow-hidden"
            style={{ background: 'var(--border)' }}
            initial={{ opacity: 0, scaleX: 0.5 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, var(--mint), var(--violet))' }}
              initial={{ scaleX: 0, transformOrigin: 'left' }}
              animate={{ scaleX: Math.min(progress, 100) / 100 }}
              transition={{ ease: 'easeOut' }}
            />
          </motion.div>

          <motion.p
            className="mt-4 text-xs font-mono"
            style={{ color: 'var(--text-muted)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {Math.min(Math.round(progress), 100)}%
          </motion.p>

          <motion.p
            className="mt-2 text-xs"
            style={{ color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Loading portfolio...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

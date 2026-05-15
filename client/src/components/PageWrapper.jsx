import React from 'react';
import { motion } from 'framer-motion';

const variants = {
  initial:  { opacity: 0, y: 24 },
  animate:  { opacity: 1, y: 0 },
  exit:     { opacity: 0, y: -16 },
};

export default function PageWrapper({ children, className = '' }) {
  return (
    <motion.main
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`min-h-screen pt-16 ${className}`}
    >
      {children}
    </motion.main>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function AnimatedCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  const springConfig = { damping: 28, stiffness: 300, mass: 0.4 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  // Slower trail
  const trailX = useSpring(cursorX, { damping: 40, stiffness: 120, mass: 0.8 });
  const trailY = useSpring(cursorY, { damping: 40, stiffness: 120, mass: 0.8 });

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = () => setClicking(true);
    const handleMouseUp   = () => setClicking(false);

    const handleEnter = (e) => {
      const tag = e.target.tagName?.toLowerCase();
      const interactive = e.target.closest('a, button, [role="button"], input, textarea, select, label');
      setHovering(!!interactive);
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleEnter);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleEnter);
    };
  }, []);

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Trail ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99998]"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          width: hovering ? 42 : 32,
          height: hovering ? 42 : 32,
          borderRadius: '50%',
          border: `1.5px solid ${hovering ? 'var(--mint)' : 'rgba(0,255,163,0.4)'}`,
          transition: 'width 0.2s, height 0.2s, border-color 0.2s',
        }}
      />
      {/* Core dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          width: clicking ? 6 : 8,
          height: clicking ? 6 : 8,
          borderRadius: '50%',
          background: 'var(--mint)',
          boxShadow: '0 0 8px var(--mint)',
          transition: 'width 0.1s, height 0.1s',
        }}
      />
    </>
  );
}

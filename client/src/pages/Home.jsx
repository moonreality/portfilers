import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import PageWrapper from '../components/PageWrapper.jsx';
import { PORTFOLIO } from '../config.js';

/* ── Typewriter ──────────────────────────────────────── */
function Typewriter({ strings, speed = 70, pause = 2200 }) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx]         = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = strings[idx];
    let timer;
    if (!deleting && display === target) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && display === '') {
      setDeleting(false);
      setIdx((i) => (i + 1) % strings.length);
    } else {
      timer = setTimeout(() => {
        setDisplay(deleting ? display.slice(0, -1) : target.slice(0, display.length + 1));
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timer);
  }, [display, deleting, idx, strings, speed, pause]);

  return (
    <span>
      {display}
      <span className="cursor-blink" />
    </span>
  );
}

/* ── Floating avatar placeholder ────────────────────── */
function AvatarPlaceholder() {
  return (
    <motion.div
      className="relative mx-auto"
      style={{ width: 220, height: 220 }}
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Spinning ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: '2px solid transparent',
          borderTopColor: 'var(--mint)',
          borderRightColor: 'rgba(0,255,163,0.3)'
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
      {/* Inner ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: 12,
          border: '1px dashed rgba(124,58,237,0.4)',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      />

      {/* Core avatar */}
      <div
        className="absolute rounded-full flex items-center justify-center"
        style={{
          inset: 20,
          background: 'linear-gradient(135deg, rgba(0,255,163,0.12) 0%, rgba(124,58,237,0.12) 100%)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(20px)'
        }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="22" r="12" fill="url(#av-lg)" opacity="0.9"/>
          <path d="M8 52 C8 38 52 38 52 52" fill="url(#av-lg)" opacity="0.7"/>
          <defs>
            <linearGradient id="av-lg" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00ffa3"/>
              <stop offset="1" stopColor="#7c3aed"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Orbit dots */}
      {[0, 120, 240].map((deg) => (
        <motion.div
          key={deg}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: 'var(--mint)',
            top: '50%',
            left: '50%',
            transformOrigin: '0 0',
          }}
          animate={{ rotate: [deg, deg + 360] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        >
          <div
            className="absolute w-2 h-2 rounded-full"
            style={{
              transform: `translateX(90px) translateY(-4px)`,
              background: deg === 0 ? 'var(--mint)' : deg === 120 ? 'var(--violet)' : '#ff6b6b',
              opacity: 0.8
            }}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ── Stat card ───────────────────────────────────────── */
function StatCard({ value, label, delay }) {
  return (
    <motion.div
      className="glass-card px-6 py-5 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <div className="font-display text-3xl font-800 gradient-text">{value}</div>
      <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
    </motion.div>
  );
}

/* ── Page ────────────────────────────────────────────── */
export default function Home() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 30 });

  useEffect(() => {
    const move = (e) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 30);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 30);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <PageWrapper>
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <motion.div
          className="orb absolute w-[600px] h-[600px] opacity-[0.07]"
          style={{ background: 'var(--mint)', top: '-15%', right: '-10%', x: springX, y: springY }}
        />
        <motion.div
          className="orb absolute w-[400px] h-[400px] opacity-[0.06]"
          style={{ background: 'var(--violet)', bottom: '5%', left: '-8%', x: springX, y: springY }}
        />
      </div>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pb-20">
        <div className="max-w-6xl w-full mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <span className="section-label">Welcome to my portfolio</span>
              </motion.div>

              <motion.h1
                className="font-display font-800 mt-3 leading-[1.05]"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', color: 'var(--text)' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                Hi, I'm{' '}
                <span className="gradient-text">{PORTFOLIO.name}</span>
              </motion.h1>

              <motion.div
                className="mt-4 font-display text-xl font-600"
                style={{ color: 'var(--text-muted)', minHeight: '2rem' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Typewriter strings={PORTFOLIO.taglines} />
              </motion.div>

              <motion.p
                className="mt-6 text-base leading-relaxed max-w-lg"
                style={{ color: 'var(--text-muted)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {PORTFOLIO.bio.split('\n\n')[0]}
              </motion.p>

              <motion.div
                className="mt-8 flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
              >
                <Link to="/projects" className="btn-primary">
                  View Projects →
                </Link>
                <Link to="/contact" className="btn-ghost">
                  Get in Touch
                </Link>
              </motion.div>

              {/* Social links */}
              <motion.div
                className="mt-8 flex items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                {[
                  { href: PORTFOLIO.github,   icon: 'GH', label: 'GitHub' },
                  { href: PORTFOLIO.linkedin, icon: 'LI', label: 'LinkedIn' },
                  { href: PORTFOLIO.twitter,  icon: 'TW', label: 'Twitter' },
                ].map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-mono font-700 transition-all duration-200"
                    style={{
                      background: 'var(--card)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-muted)'
                    }}
                    aria-label={label}
                  >
                    <motion.span whileHover={{ scale: 1.1 }} style={{ color: 'var(--mint)' }}>
                      {icon}
                    </motion.span>
                  </a>
                ))}
                <span className="text-xs" style={{ color: 'var(--text-faint)' }}>
                  {PORTFOLIO.email}
                </span>
              </motion.div>
            </div>

            {/* Right: Avatar */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {PORTFOLIO.profileImage ? (
                <motion.img
                  src={PORTFOLIO.profileImage}
                  alt={PORTFOLIO.name}
                  className="w-56 h-56 rounded-full object-cover"
                  style={{
                    border: '2px solid var(--mint)',
                    boxShadow: '0 0 60px rgba(0,255,163,0.2)',
                    animation: 'float 6s ease-in-out infinite'
                  }}
                />
              ) : (
                <AvatarPlaceholder />
              )}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-xs" style={{ color: 'var(--text-faint)', fontFamily: 'JetBrains Mono' }}>scroll</span>
          <motion.div
            className="w-[1px] h-10"
            style={{ background: 'linear-gradient(var(--mint), transparent)' }}
            animate={{ scaleY: [1, 0.4, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </section>

      {/* Stats row */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard value="5+" label="Years Experience" delay={0.1} />
          <StatCard value="30+" label="Projects Built" delay={0.2} />
          <StatCard value="15k+" label="Lines of Code" delay={0.3} />
          <StatCard value="∞" label="Curiosity" delay={0.4} />
        </div>
      </section>

      {/* Featured tech */}
      <section className="px-6 pb-32">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="glass-card p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label mb-6">Tech I work with</p>
            <div className="flex flex-wrap gap-3">
              {['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Tailwind CSS', 'Framer Motion', 'GraphQL'].map((tech, i) => (
                <motion.span
                  key={tech}
                  className="tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ scale: 1.05, y: -1 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}

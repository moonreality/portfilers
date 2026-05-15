import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const NAV_LINKS = [
  { path: '/',         label: 'Home',     icon: '⌂' },
  { path: '/about',    label: 'About',    icon: '◉' },
  { path: '/skills',   label: 'Skills',   icon: '◈' },
  { path: '/projects', label: 'Projects', icon: '◧' },
  { path: '/contact',  label: 'Contact',  icon: '◎' },
  // { path: '/admin',    label: 'Admin',    icon: '🔐' },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: scrolled
            ? isDark ? 'rgba(6,6,16,0.85)' : 'rgba(240,240,248,0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                <motion.path
                  d="M17 2L31 9.5V24.5L17 32L3 24.5V9.5L17 2Z"
                  stroke="url(#nav-lg)"
                  strokeWidth="1.5"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
                <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle"
                  fill="url(#nav-lg)" fontSize="12" fontFamily="Syne" fontWeight="800">
                  T
                </text>
                <defs>
                  <linearGradient id="nav-lg" x1="3" y1="2" x2="31" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00ffa3" />
                    <stop offset="1" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="font-display font-800 text-base hidden sm:block" style={{ color: 'var(--text)' }}>
              <span className="gradient-text">Tayyab</span>
            </span>
          </NavLink>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--mint)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-lg"
                        style={{ background: 'rgba(0,255,163,0.08)', border: '1px solid rgba(0,255,163,0.2)' }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-colors"
              style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? '☀' : '◗'}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Mobile hamburger */}
            <motion.button
              className="md:hidden w-9 h-9 rounded-lg flex flex-col items-center justify-center gap-[5px]"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              onClick={() => setMenuOpen((o) => !o)}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              <motion.span
                className="block w-4 h-[1.5px] rounded"
                style={{ background: 'var(--text)' }}
                animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
              />
              <motion.span
                className="block w-4 h-[1.5px] rounded"
                style={{ background: 'var(--text)' }}
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
              />
              <motion.span
                className="block w-4 h-[1.5px] rounded"
                style={{ background: 'var(--text)' }}
                animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
              />
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed top-16 left-0 right-0 z-40 md:hidden"
            style={{
              background: isDark ? 'rgba(6,6,16,0.97)' : 'rgba(240,240,248,0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
            }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(({ path, label, icon }, i) => (
                <motion.div
                  key={path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={path}
                    end={path === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'text-[var(--mint)] bg-[rgba(0,255,163,0.08)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--card)]'
                      }`
                    }
                  >
                    <span className="text-base">{icon}</span>
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

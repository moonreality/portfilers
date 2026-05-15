import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper.jsx';
import { PORTFOLIO } from '../config.js';

const TYPE_COLOR = {
  work:      { bg: 'rgba(0,255,163,0.1)',  border: 'rgba(0,255,163,0.3)',  dot: '#00ffa3' },
  education: { bg: 'rgba(124,58,237,0.1)', border: 'rgba(124,58,237,0.3)', dot: '#7c3aed' },
  project:   { bg: 'rgba(255,107,107,0.1)',border: 'rgba(255,107,107,0.3)', dot: '#ff6b6b' },
  milestone: { bg: 'rgba(255,200,0,0.1)',  border: 'rgba(255,200,0,0.3)',  dot: '#ffc800' },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } }
};
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }
};

export default function About() {
  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
          <p className="section-label">Get to know me</p>
          <h1 className="font-display font-800 mt-2" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: 'var(--text)' }}>
            About <span className="gradient-text">Me</span>
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Bio column */}
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="lg:col-span-3 space-y-8"
          >
            {/* Avatar / identity card */}
            <motion.div variants={fadeUp} className="glass-card p-6 flex items-center gap-5">
              <div
                className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center font-display font-800 text-xl"
                style={{ background: 'linear-gradient(135deg, rgba(0,255,163,0.15), rgba(124,58,237,0.15))', border: '1px solid var(--border)' }}
              >
                <span className="gradient-text">{PORTFOLIO.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div>
                <h2 className="font-display font-700 text-lg" style={{ color: 'var(--text)' }}>{PORTFOLIO.name}</h2>
                <p className="text-sm" style={{ color: 'var(--mint)' }}>{PORTFOLIO.title}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{PORTFOLIO.email}</p>
              </div>
            </motion.div>

            {/* Bio text */}
            <motion.div variants={fadeUp} className="glass-card p-6 space-y-4">
              <h3 className="font-display font-700 text-base" style={{ color: 'var(--text)' }}>My Story</h3>
              {PORTFOLIO.bio.split('\n\n').map((para, i) => (
                <p key={i} className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {para.trim()}
                </p>
              ))}
            </motion.div>

            {/* Highlights */}
            <motion.div variants={fadeUp} className="glass-card p-6">
              <h3 className="font-display font-700 text-base mb-4" style={{ color: 'var(--text)' }}>What I do best</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: '⚡', text: 'Performant UIs' },
                  { icon: '🔧', text: 'API Design' },
                  { icon: '🗄️', text: 'Database Architecture' },
                  { icon: '✨', text: 'Pixel-perfect Design' },
                  { icon: '🔐', text: 'Security & Auth' },
                  { icon: '☁️', text: 'Cloud Deployments' },
                ].map(({ icon, text }) => (
                  <motion.div
                    key={text}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span>{icon}</span> {text}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="flex gap-3 flex-wrap">
              <Link to="/projects" className="btn-primary">View My Work →</Link>
              <Link to="/skills" className="btn-ghost">See Skills</Link>
            </motion.div>
          </motion.div>

          {/* Timeline column */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-display font-700 text-base mb-6" style={{ color: 'var(--text)' }}>Journey</h3>

            <div className="relative">
              {/* Line */}
              <div
                className="absolute left-[19px] top-4 bottom-4 w-[1px]"
                style={{ background: 'var(--border)' }}
              />

              <div className="space-y-5">
                {PORTFOLIO.timeline.map(({ year, title, org, type }, i) => {
                  const col = TYPE_COLOR[type] || TYPE_COLOR.milestone;
                  return (
                    <motion.div
                      key={i}
                      className="flex gap-4"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      {/* Dot */}
                      <div className="relative flex-shrink-0 mt-1">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center z-10"
                          style={{ background: col.bg, border: `1px solid ${col.border}` }}
                        >
                          <div className="w-2 h-2 rounded-full" style={{ background: col.dot }} />
                        </div>
                      </div>

                      {/* Content */}
                      <motion.div
                        className="glass-card p-4 flex-1 cursor-default"
                        whileHover={{ x: 4 }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-mono" style={{ color: col.dot }}>{year}</span>
                          <span
                            className="text-[10px] px-2 py-0.5 rounded-full capitalize"
                            style={{ background: col.bg, color: col.dot, border: `1px solid ${col.border}` }}
                          >
                            {type}
                          </span>
                        </div>
                        <p className="font-600 text-sm" style={{ color: 'var(--text)' }}>{title}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{org}</p>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}

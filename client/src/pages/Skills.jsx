import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import PageWrapper from '../components/PageWrapper.jsx';
import { PORTFOLIO } from '../config.js';

/* ── Animated skill bar ──────────────────────────────── */
function SkillBar({ name, level, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="group"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.45 }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-600" style={{ color: 'var(--text)' }}>{name}</span>
        <motion.span
          className="text-xs font-mono"
          style={{ color: 'var(--mint)' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level / 100 } : { scaleX: 0 }}
          transition={{ delay: delay + 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

/* ── Category card ───────────────────────────────────── */
function CategoryCard({ title, icon, skills, delay, accentColor }) {
  return (
    <motion.div
      className="glass-card p-7"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: `${accentColor}18`, border: `1px solid ${accentColor}40` }}
        >
          {icon}
        </div>
        <div>
          <p className="font-display font-700 text-sm" style={{ color: 'var(--text)' }}>{title}</p>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{skills.length} skills</p>
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-4">
        {skills.map(({ name, level }, i) => (
          <SkillBar key={name} name={name} level={level} delay={delay + i * 0.06} />
        ))}
      </div>
    </motion.div>
  );
}

/* ── Hexagon skill chip ──────────────────────────────── */
function SkillChip({ name, level, i }) {
  const color = level >= 85 ? '#00ffa3' : level >= 70 ? '#7c3aed' : '#ff6b6b';
  return (
    <motion.div
      className="glass-card px-4 py-3 flex items-center gap-3"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.04 }}
      whileHover={{ y: -3, scale: 1.02 }}
    >
      <div
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
      <span className="text-sm font-600" style={{ color: 'var(--text)' }}>{name}</span>
      <span className="text-xs font-mono ml-auto" style={{ color }}>{level}%</span>
    </motion.div>
  );
}

/* ── Page ────────────────────────────────────────────── */
export default function Skills() {
  const allSkills = [
    ...PORTFOLIO.skills.languages,
    ...PORTFOLIO.skills.frameworks,
    ...PORTFOLIO.skills.tools,
  ].sort((a, b) => b.level - a.level);

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 max-w-2xl">
          <p className="section-label">What I know</p>
          <h1 className="font-display font-800 mt-2" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: 'var(--text)' }}>
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            A curated overview of the technologies I work with daily — from frontend UI craftsmanship
            to backend architecture and infrastructure.
          </p>
        </motion.div>

        {/* Summary chips — top skills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <p className="section-label mb-4">Top proficiencies</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {allSkills.slice(0, 12).map((skill, i) => (
              <SkillChip key={skill.name} {...skill} i={i} />
            ))}
          </div>
        </motion.div>

        {/* Category progress bars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          <CategoryCard
            title="Languages"
            icon="⟨/⟩"
            skills={PORTFOLIO.skills.languages}
            delay={0.0}
            accentColor="#00ffa3"
          />
          <CategoryCard
            title="Frameworks & Libraries"
            icon="◈"
            skills={PORTFOLIO.skills.frameworks}
            delay={0.1}
            accentColor="#7c3aed"
          />
          <CategoryCard
            title="Tools & Infrastructure"
            icon="⚙"
            skills={PORTFOLIO.skills.tools}
            delay={0.2}
            accentColor="#ff6b6b"
          />
        </div>

        {/* Learning section */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-4">Currently learning</p>
          <div className="flex flex-wrap gap-3">
            {['React', 'Nodejs', 'Nextjs', 'Go', 'SQL', 'Cloud Computing'].map((item, i) => (
              <motion.span
                key={item}
                className="tag"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.08, y: -1 }}
                style={{ borderColor: 'rgba(124,58,237,0.4)', color: '#a78bfa', background: 'rgba(124,58,237,0.08)' }}
              >
                {item} ✦
              </motion.span>
            ))}
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--text-muted)' }}>
            Always exploring the frontier — I believe the best engineers never stop being students.
          </p>
        </motion.div>
      </div>
    </PageWrapper>
  );
}

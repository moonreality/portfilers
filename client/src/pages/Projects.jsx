import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import PageWrapper from '../components/PageWrapper.jsx';
import AddProjectModal from '../components/AddProjectModal.jsx';
import { API_URL } from '../config.js';

/* ── Project card ─────────────────────────────────────── */
function StarRating({ rating, count, projectId, onRate }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[1,2,3,4,5].map(n => (
          <button
            key={n}
            className="text-base transition-colors duration-100"
            style={{ color: n <= (hover || Math.round(rating)) ? '#ffc800' : 'var(--text-faint)' }}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onRate(projectId, n)}
            aria-label={`Rate ${n}`}
          >
            ★
          </button>
        ))}
      </div>
      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
        {rating > 0 ? rating.toFixed(1) : '—'} ({count})
      </span>
    </div>
  );
}

function ProjectCard({ project, onRate, index }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card overflow-hidden flex flex-col group"
    >
      {/* Preview image */}
      <div className="relative w-full aspect-video overflow-hidden bg-[var(--card)]">
        {!imgError ? (
          <img
            src={project.previewImage}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl mb-2">⬡</div>
              <p className="text-xs" style={{ color: 'var(--text-faint)' }}>No preview</p>
            </div>
          </div>
        )}

        {/* Preference badge */}
        {project.preference > 0 && (
          <div
            className="absolute top-3 left-3 text-xs px-2 py-0.5 rounded-full font-mono font-600"
            style={{ background: 'rgba(0,255,163,0.15)', border: '1px solid rgba(0,255,163,0.4)', color: '#00ffa3' }}
          >
            #{project.preference}
          </div>
        )}

        {/* Hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          style={{ background: 'rgba(6,6,16,0.7)' }}
        >
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs px-4 py-2"
              onClick={e => e.stopPropagation()}
            >
              View Project ↗
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-700 text-base leading-snug" style={{ color: 'var(--text)' }}>
            {project.title}
          </h3>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors"
              style={{ background: 'var(--card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
            >
              ↗
            </a>
          )}
        </div>

        <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'var(--text-muted)' }}>
          {project.description.length > 130
            ? project.description.slice(0, 130) + '…'
            : project.description}
        </p>

        {/* Tags */}
        {project.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.slice(0, 4).map(tag => (
              <span key={tag} className="tag text-[10px]">{tag}</span>
            ))}
          </div>
        )}

        {/* Rating */}
        <StarRating
          rating={project.rating}
          count={project.ratingCount}
          projectId={project._id}
          onRate={onRate}
        />
      </div>
    </motion.article>
  );
}

/* ── Skeleton ─────────────────────────────────────────── */
function CardSkeleton() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="aspect-video skeleton" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-5 w-3/4 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-2/3 rounded" />
        <div className="skeleton h-4 w-1/2 rounded mt-4" />
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────── */
const SORT_OPTIONS = [
  { value: 'preference', label: '⭑ My Picks' },
  { value: 'rating',     label: '★ Highest Rated' },
  { value: 'newest',     label: '🕒 Newest' },
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]  = useState(true);
  const [error, setError]      = useState('');
  const [search, setSearch]    = useState('');
  const [sortBy, setSortBy]    = useState('preference');
  const [showAdd, setShowAdd]  = useState(false);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.get(`${API_URL}/api/projects`);
      setProjects(data.data || []);
    } catch {
      setError('Could not load projects. Is the server running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const handleRate = async (projectId, rating) => {
    try {
      const { data } = await axios.put(`${API_URL}/api/projects/${projectId}/rate`, { rating });
      setProjects(prev => prev.map(p => p._id === projectId ? data.data : p));
      toast.success('Rating saved! ⭐');
    } catch {
      toast.error('Could not save rating');
    }
  };

  const handleAdded = (newProject) => {
    setProjects(prev => [newProject, ...prev]);
  };

  const filtered = useMemo(() => {
    let list = [...projects];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    if (sortBy === 'preference') {
      list.sort((a, b) => (b.preference - a.preference) || (b.rating - a.rating));
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount);
    } else {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return list;
  }, [projects, search, sortBy]);

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="section-label">What I've built</p>
            <h1 className="font-display font-800 mt-2" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: 'var(--text)' }}>
              My <span className="gradient-text">Projects</span>
            </h1>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            onClick={() => setShowAdd(true)}
            className="btn-primary flex-shrink-0"
          >
            + Add Project
          </motion.button>
        </div>

        {/* Controls */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {/* Search */}
          <div className="relative flex-1">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-sm"
              style={{ color: 'var(--text-muted)' }}
            >
              ⌕
            </span>
            <input
              className="glass-input pl-9"
              type="text"
              placeholder="Search projects by name, description, or tag…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Sort */}
          <div className="flex gap-2">
            {SORT_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setSortBy(value)}
                className="text-xs px-4 py-2 rounded-lg font-600 whitespace-nowrap transition-all duration-200"
                style={{
                  background: sortBy === value ? 'rgba(0,255,163,0.12)' : 'var(--card)',
                  border: `1px solid ${sortBy === value ? 'rgba(0,255,163,0.4)' : 'var(--border)'}`,
                  color: sortBy === value ? 'var(--mint)' : 'var(--text-muted)'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Result count */}
        {!loading && !error && (
          <motion.p
            className="text-xs mb-6"
            style={{ color: 'var(--text-faint)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {filtered.length === 0 ? 'No projects found' : `${filtered.length} project${filtered.length !== 1 ? 's' : ''}`}
            {search && ` matching "${search}"`}
          </motion.p>
        )}

        {/* Error */}
        {error && (
          <motion.div
            className="glass-card p-6 text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-base mb-3" style={{ color: '#ff6b6b' }}>⚠ {error}</p>
            <button onClick={fetchProjects} className="btn-ghost text-sm">Try again</button>
          </motion.div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                filtered.map((project, i) => (
                  <ProjectCard key={project._id} project={project} onRate={handleRate} index={i} />
                ))
              ) : (
                !error && (
                  <motion.div
                    className="col-span-full glass-card p-12 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="text-4xl mb-4">◎</div>
                    <p className="font-display font-700 text-lg mb-2" style={{ color: 'var(--text)' }}>
                      No projects yet
                    </p>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                      {search ? 'Try a different search term.' : 'Click "Add Project" to add your first project!'}
                    </p>
                    {!search && (
                      <button onClick={() => setShowAdd(true)} className="btn-primary">
                        + Add First Project
                      </button>
                    )}
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Add Project Modal */}
      {showAdd && (
        <AddProjectModal onClose={() => setShowAdd(false)} onAdded={handleAdded} />
      )}
    </PageWrapper>
  );
}

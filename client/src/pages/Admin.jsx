import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import PageWrapper from '../components/PageWrapper.jsx';
import EditProjectModal from '../components/EditProjectModal.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import { API_URL } from '../config.js';

// ─────────────────────────────────────────────────────────────────────────────
//  AUTH GATE
// ─────────────────────────────────────────────────────────────────────────────
function AuthGate({ onAuth }) {
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [shake, setShake]       = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password.trim()) return;
    setLoading(true);
    try {
      // We test auth by hitting a protected endpoint that only returns 401 on bad pw
      await axios.get(`${API_URL}/api/messages?password=${encodeURIComponent(password)}`);
      toast.success('Access granted 🔐');
      onAuth(password);
    } catch (err) {
      if (err.response?.status === 401) {
        setShake(true);
        setTimeout(() => setShake(false), 600);
        toast.error('Incorrect password');
      } else {
        // Server might be down but pw could be correct if status ≠ 401
        // Try a different signal: just store it and let dashboard routes validate
        toast.error('Server error — check your connection');
      }
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="min-h-screen flex items-center justify-center px-6">
        {/* Background orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
          <div className="orb absolute w-96 h-96 opacity-[0.06]" style={{ background: 'var(--violet)', top: '-10%', right: '-5%' }} />
          <div className="orb absolute w-64 h-64 opacity-[0.05]" style={{ background: 'var(--mint)', bottom: '5%', left: '-5%' }} />
        </div>

        <motion.div
          className="glass-card w-full max-w-sm p-10 relative overflow-hidden"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="h-1 w-full absolute top-0 left-0" style={{ background: 'linear-gradient(90deg, var(--violet), var(--mint))' }} />

          <div className="text-center mb-8">
            <motion.div
              className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl"
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.3)' }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              🔐
            </motion.div>
            <p className="section-label mb-1">Restricted</p>
            <h1 className="font-display font-800 text-xl" style={{ color: 'var(--text)' }}>Admin Access</h1>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Enter your admin password to continue</p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4"
            animate={shake ? { x: [-10, 10, -8, 8, -4, 0] } : {}}
            transition={{ duration: 0.4 }}
          >
            <div>
              <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Password <span style={{ color: 'var(--mint)' }}>*</span>
              </label>
              <input
                className="glass-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading
                ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                : 'Enter Dashboard →'}
            </button>
          </motion.form>
        </motion.div>
      </div>
    </PageWrapper>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  TABS
// ─────────────────────────────────────────────────────────────────────────────
const TABS = [
  { id: 'projects', label: 'Projects', icon: '◧' },
  { id: 'ratings',  label: 'Ratings',  icon: '⭐' },
  { id: 'messages', label: 'Messages', icon: '📩' },
];

// ─────────────────────────────────────────────────────────────────────────────
//  PROJECTS TAB
// ─────────────────────────────────────────────────────────────────────────────
function ProjectsTab({ adminPassword }) {
  const [projects, setProjects]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [editProject, setEditProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting]       = useState(false);
  const [showAdd, setShowAdd]         = useState(false);

  // Add form state
  const [addForm, setAddForm] = useState({ title: '', previewImage: '', description: '', link: '', preference: '', tags: '' });
  const [addLoading, setAddLoading] = useState(false);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API_URL}/api/projects`);
      setProjects(data.data || []);
    } catch { toast.error('Failed to load projects'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await axios.delete(`${API_URL}/api/projects/${deleteTarget._id}`, { data: { password: adminPassword } });
      setProjects(p => p.filter(x => x._id !== deleteTarget._id));
      toast.success('Project deleted');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Delete failed');
    } finally { setDeleting(false); }
  };

  const setAdd = (key) => (e) => setAddForm(p => ({ ...p, [key]: e.target.value }));

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!addForm.title.trim() || !addForm.previewImage.trim() || !addForm.description.trim()) {
      return toast.error('Title, Preview Image, and Description required');
    }
    setAddLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/api/projects`, {
        password: adminPassword,
        ...addForm,
        preference: Number(addForm.preference) || 0,
      });
      setProjects(p => [data.data, ...p]);
      toast.success('Project added! 🚀');
      setShowAdd(false);
      setAddForm({ title: '', previewImage: '', description: '', link: '', preference: '', tags: '' });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Add failed');
    } finally { setAddLoading(false); }
  };

  if (loading) return (
    <div className="grid gap-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="skeleton h-20 rounded-xl" />
      ))}
    </div>
  );

  return (
    <div>
      {/* Add project toggle */}
      <div className="flex items-center justify-between mb-6">
        <p className="font-display font-700 text-base" style={{ color: 'var(--text)' }}>
          {projects.length} project{projects.length !== 1 ? 's' : ''}
        </p>
        <motion.button
          onClick={() => setShowAdd(s => !s)}
          className={showAdd ? 'btn-ghost text-sm' : 'btn-primary text-sm'}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          {showAdd ? '✕ Cancel' : '+ Add Project'}
        </motion.button>
      </div>

      {/* Add form */}
      <AnimatePresence>
        {showAdd && (
          <motion.form
            onSubmit={handleAdd}
            className="glass-card p-6 mb-6 space-y-4"
            initial={{ opacity: 0, y: -10, scaleY: 0.9 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.9 }}
            style={{ transformOrigin: 'top' }}
          >
            <div className="h-0.5 w-full rounded mb-4" style={{ background: 'linear-gradient(90deg, var(--mint), var(--violet))' }} />
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { k: 'title', l: 'Title *', p: 'Project name' },
                { k: 'previewImage', l: 'Preview Image URL *', p: 'https://...' },
                { k: 'link', l: 'Project Link', p: 'https://github.com/...' },
                { k: 'tags', l: 'Tags (comma-separated)', p: 'React, Node' },
              ].map(({ k, l, p }) => (
                <div key={k}>
                  <label className="block text-xs font-600 mb-1" style={{ color: 'var(--text-muted)' }}>{l}</label>
                  <input className="glass-input" placeholder={p} value={addForm[k]} onChange={setAdd(k)} />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-xs font-600 mb-1" style={{ color: 'var(--text-muted)' }}>Description *</label>
              <textarea className="glass-input" rows={2} value={addForm.description} onChange={setAdd('description')} placeholder="Describe the project..." />
            </div>
            <div className="flex items-center gap-4">
              <div className="w-36">
                <label className="block text-xs font-600 mb-1" style={{ color: 'var(--text-muted)' }}>Preference Rank</label>
                <input className="glass-input" type="number" min="0" placeholder="0" value={addForm.preference} onChange={setAdd('preference')} />
              </div>
              <button type="submit" disabled={addLoading} className="btn-primary mt-4">
                {addLoading ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : '🚀 Add Project'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Project rows */}
      <div className="space-y-3">
        {projects.length === 0 ? (
          <div className="glass-card p-10 text-center">
            <p className="text-3xl mb-3">◎</p>
            <p style={{ color: 'var(--text-muted)' }}>No projects yet. Add your first one above.</p>
          </div>
        ) : (
          projects.map((p, i) => (
            <motion.div
              key={p._id}
              className="glass-card p-5 flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              layout
            >
              {/* Thumb */}
              <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0" style={{ background: 'var(--card)' }}>
                <img src={p.previewImage} alt="" className="w-full h-full object-cover" onError={e => { e.target.style.display='none'; }} />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-600 text-sm truncate" style={{ color: 'var(--text)' }}>{p.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    ★ {p.rating?.toFixed(1) || '0.0'} ({p.ratingCount || 0} votes)
                  </span>
                  {p.preference > 0 && (
                    <span className="text-xs" style={{ color: 'var(--mint)' }}>#{p.preference} priority</span>
                  )}
                  {p.tags?.length > 0 && (
                    <div className="hidden sm:flex gap-1">
                      {p.tags.slice(0, 2).map(t => <span key={t} className="tag text-[10px]">{t}</span>)}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-shrink-0">
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-colors"
                    style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    ↗
                  </a>
                )}
                <motion.button
                  onClick={() => setEditProject(p)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs"
                  style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Edit"
                >
                  ✏
                </motion.button>
                <motion.button
                  onClick={() => setDeleteTarget(p)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs"
                  style={{ background: 'rgba(255,107,107,0.12)', border: '1px solid rgba(255,107,107,0.3)', color: '#ff6b6b' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Delete"
                >
                  ✕
                </motion.button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Edit modal */}
      {editProject && (
        <EditProjectModal
          project={editProject}
          adminPassword={adminPassword}
          onClose={() => setEditProject(null)}
          onUpdated={(updated) => {
            setProjects(prev => prev.map(p => p._id === updated._id ? updated : p));
            setEditProject(null);
          }}
        />
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Project"
          message={`Delete "${deleteTarget.title}"? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  RATINGS TAB
// ─────────────────────────────────────────────────────────────────────────────
function RatingsTab() {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/api/ratings`)
      .then(r => setRatings(r.data.data || []))
      .catch(() => toast.error('Failed to load ratings'))
      .finally(() => setLoading(false));
  }, []);

  const maxCount = Math.max(...ratings.map(r => r.count), 1);

  if (loading) return <div className="skeleton h-48 rounded-xl" />;

  return (
    <div>
      <p className="font-display font-700 text-base mb-6" style={{ color: 'var(--text)' }}>
        Page Ratings Overview
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {ratings.map(({ pageName, average, count }) => (
          <motion.div
            key={pageName}
            className="glass-card p-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="capitalize font-600 text-sm" style={{ color: 'var(--text)' }}>{pageName}</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(0,255,163,0.1)', color: 'var(--mint)', border: '1px solid rgba(0,255,163,0.2)' }}>
                {count} vote{count !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Stars */}
            <div className="flex gap-0.5 mb-2">
              {[1,2,3,4,5].map(n => (
                <span key={n} className="text-lg" style={{ color: n <= Math.round(average) ? '#ffc800' : 'var(--text-faint)' }}>★</span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="font-display font-700 text-2xl gradient-text">
                {average > 0 ? average.toFixed(1) : '—'}
              </span>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>/ 5.0</span>
            </div>

            {/* Bar */}
            <div className="skill-bar-track mt-3">
              <motion.div
                className="skill-bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: average / 5 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Volume bar chart */}
      <div className="glass-card p-6">
        <p className="section-label mb-5">Rating volume</p>
        <div className="flex items-end gap-4 h-32">
          {ratings.map(({ pageName, count }) => (
            <div key={pageName} className="flex flex-col items-center gap-2 flex-1">
              <span className="text-xs font-mono" style={{ color: 'var(--mint)' }}>{count}</span>
              <motion.div
                className="w-full rounded-t-lg"
                style={{
                  background: 'linear-gradient(180deg, var(--mint) 0%, rgba(0,255,163,0.3) 100%)',
                  minHeight: 4
                }}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max((count / maxCount) * 100, 5)}%` }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
              <span className="text-xs capitalize" style={{ color: 'var(--text-muted)' }}>{pageName}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  MESSAGES TAB
// ─────────────────────────────────────────────────────────────────────────────
function MessagesTab({ adminPassword }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading]  = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/api/messages?password=${encodeURIComponent(adminPassword)}`)
      .then(r => setMessages(r.data.data || []))
      .catch(err => {
        if (err.response?.status === 401) toast.error('Unauthorized');
        else toast.error('Failed to load messages');
      })
      .finally(() => setLoading(false));
  }, [adminPassword]);

  if (loading) return (
    <div className="space-y-3">
      {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
    </div>
  );

  return (
    <div>
      <p className="font-display font-700 text-base mb-6" style={{ color: 'var(--text)' }}>
        {messages.length} message{messages.length !== 1 ? 's' : ''}
      </p>

      {messages.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-4xl mb-3">📭</p>
          <p style={{ color: 'var(--text-muted)' }}>No messages yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg, i) => (
            <motion.div
              key={msg._id}
              className="glass-card overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setExpanded(expanded === msg._id ? null : msg._id)}
            >
              <div className="p-5 flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-sm"
                  style={{ background: 'rgba(0,255,163,0.1)', border: '1px solid rgba(0,255,163,0.2)' }}
                >
                  📬
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-600 text-sm truncate" style={{ color: 'var(--text)' }}>{msg.title}</p>
                    <span className="text-xs flex-shrink-0" style={{ color: 'var(--text-faint)' }}>
                      {new Date(msg.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>{msg.preview}</p>
                  {(msg.name || msg.email) && (
                    <p className="text-xs mt-1" style={{ color: 'var(--mint)' }}>
                      {msg.name !== 'Anonymous' ? msg.name : ''}{msg.email ? ` · ${msg.email}` : ''}
                    </p>
                  )}
                </div>
                <motion.span
                  style={{ color: 'var(--text-muted)' }}
                  animate={{ rotate: expanded === msg._id ? 180 : 0 }}
                  className="text-xs flex-shrink-0"
                >
                  ▾
                </motion.span>
              </div>

              <AnimatePresence>
                {expanded === msg._id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-5 pb-5 pt-0">
                      <div className="h-px mb-4" style={{ background: 'var(--border)' }} />
                      <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-muted)' }}>
                        {msg.content}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  MAIN DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
export default function Admin() {
  const [adminPassword, setAdminPassword] = useState(() => sessionStorage.getItem('admin_pw') || '');
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab]         = useState('projects');

  const handleAuth = (pw) => {
    setAdminPassword(pw);
    sessionStorage.setItem('admin_pw', pw);
    setAuthenticated(true);
  };

  const handleLogout = () => {
    setAdminPassword('');
    sessionStorage.removeItem('admin_pw');
    setAuthenticated(false);
  };

  // Try restoring session
  useEffect(() => {
    const saved = sessionStorage.getItem('admin_pw');
    if (saved) {
      axios.get(`${API_URL}/api/messages?password=${encodeURIComponent(saved)}`)
        .then(() => { setAdminPassword(saved); setAuthenticated(true); })
        .catch(() => { sessionStorage.removeItem('admin_pw'); });
    }
  }, []);

  if (!authenticated) return <AuthGate onAuth={handleAuth} />;

  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="section-label">Restricted Area</p>
            <h1 className="font-display font-800 mt-1" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}>
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
          </motion.div>
          <motion.button
            onClick={handleLogout}
            className="btn-ghost text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ⏻ Logout
          </motion.button>
        </div>

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-3 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {TABS.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`glass-card p-5 text-center transition-all duration-200 ${activeTab === id ? 'border-[var(--mint)]' : ''}`}
              style={{ borderColor: activeTab === id ? 'rgba(0,255,163,0.4)' : 'var(--border)' }}
            >
              <span className="text-2xl block mb-1">{icon}</span>
              <span className="text-xs font-600" style={{ color: activeTab === id ? 'var(--mint)' : 'var(--text-muted)' }}>
                {label}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Tab indicator */}
        <div className="flex gap-1 p-1 rounded-xl mb-8" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="relative flex-1 py-2.5 text-sm font-600 rounded-lg transition-colors duration-200"
              style={{ color: activeTab === id ? 'var(--text)' : 'var(--text-muted)' }}
            >
              {activeTab === id && (
                <motion.div
                  layoutId="admin-tab"
                  className="absolute inset-0 rounded-lg"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'projects' && <ProjectsTab adminPassword={adminPassword} />}
            {activeTab === 'ratings'  && <RatingsTab />}
            {activeTab === 'messages' && <MessagesTab adminPassword={adminPassword} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}

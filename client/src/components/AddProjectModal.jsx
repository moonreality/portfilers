import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { API_URL } from '../config.js';

const OVERLAY = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 }
};
const DIALOG = {
  initial: { scale: 0.88, opacity: 0, y: 30 },
  animate: { scale: 1, opacity: 1, y: 0 },
  exit:    { scale: 0.92, opacity: 0, y: 20 }
};

export default function AddProjectModal({ onClose, onAdded }) {
  const [step, setStep]       = useState('password'); // 'password' | 'form'
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: '', previewImage: '', description: '', link: '', preference: '', tags: ''
  });

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!password.trim()) return toast.error('Password is required');
    setLoading(true);
    try {
      // Quick validation: try creating with missing fields; if 401 → wrong pw
      await axios.post(`${API_URL}/api/projects`, { password });
      // If it reaches here without 401, something went wrong with our logic
      setStep('form');
    } catch (err) {
      if (err.response?.status === 401) {
        toast.error('Incorrect admin password');
      } else {
        // 400 means password was accepted but fields missing → proceed to form
        setStep('form');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const { title, previewImage, description } = form;
    if (!title.trim() || !previewImage.trim() || !description.trim()) {
      return toast.error('Title, Preview Image, and Description are required');
    }
    setLoading(true);
    try {
      const tags = form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [];
      const res = await axios.post(`${API_URL}/api/projects`, {
        password,
        title: form.title.trim(),
        previewImage: form.previewImage.trim(),
        description: form.description.trim(),
        link: form.link.trim(),
        preference: Number(form.preference) || 0,
        tags
      });
      toast.success('Project added successfully! 🚀');
      onAdded(res.data.data);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add project');
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, placeholder, type = 'text', required = false) => (
    <div>
      <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
        {label} {required && <span style={{ color: 'var(--mint)' }}>*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          className="glass-input"
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
          rows={3}
          required={required}
        />
      ) : (
        <input
          className="glass-input"
          type={type}
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
          required={required}
        />
      )}
    </div>
  );

  return (
    <AnimatePresence>
      <motion.div
        variants={OVERLAY}
        initial="initial"
        animate="animate"
        exit="exit"
        className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          variants={DIALOG}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
          className="glass-card w-full max-w-lg relative overflow-hidden"
          style={{ maxHeight: '90vh', overflowY: 'auto' }}
        >
          {/* Decorative gradient top bar */}
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--mint), var(--violet))' }} />

          <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="section-label">Admin</p>
                <h2 className="font-display font-800 text-xl" style={{ color: 'var(--text)' }}>
                  {step === 'password' ? 'Authenticate' : 'Add New Project'}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors"
                style={{ background: 'var(--card)', color: 'var(--text-muted)' }}
              >
                ✕
              </button>
            </div>

            {/* Step: Password */}
            {step === 'password' && (
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                    Admin Password <span style={{ color: 'var(--mint)' }}>*</span>
                  </label>
                  <input
                    className="glass-input"
                    type="password"
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                    required
                  />
                </div>
                <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
                  Admin access required to add projects.
                </p>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center">Cancel</button>
                  <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                    {loading ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : 'Continue →'}
                  </button>
                </div>
              </form>
            )}

            {/* Step: Form */}
            {step === 'form' && (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {field('title', 'Project Title', 'e.g. AI-Powered Dashboard', 'text', true)}
                {field('previewImage', 'Preview Image URL', 'https://...', 'url', true)}
                {field('description', 'Description', 'What does this project do?', 'textarea', true)}
                {field('link', 'Project Link', 'https://github.com/...', 'url')}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      Preference Rank
                    </label>
                    <input
                      className="glass-input"
                      type="number"
                      placeholder="0 = auto"
                      min="0"
                      value={form.preference}
                      onChange={(e) => setForm((p) => ({ ...p, preference: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      Tags (comma-separated)
                    </label>
                    <input
                      className="glass-input"
                      type="text"
                      placeholder="React, Node, MongoDB"
                      value={form.tags}
                      onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center">Cancel</button>
                  <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                    {loading ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : '🚀 Add Project'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

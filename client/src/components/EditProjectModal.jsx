import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { API_URL } from '../config.js';

export default function EditProjectModal({ project, adminPassword, onClose, onUpdated }) {
  const [form, setForm] = useState({
    title: '',
    previewImage: '',
    description: '',
    link: '',
    preference: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (project) {
      setForm({
        title: project.title || '',
        previewImage: project.previewImage || '',
        description: project.description || '',
        link: project.link || '',
        preference: project.preference?.toString() || '0',
        tags: Array.isArray(project.tags) ? project.tags.join(', ') : ''
      });
    }
  }, [project]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.previewImage.trim() || !form.description.trim()) {
      return toast.error('Title, Preview Image, and Description are required');
    }
    setLoading(true);
    try {
      const res = await axios.put(`${API_URL}/api/projects/${project._id}`, {
        password: adminPassword,
        title: form.title.trim(),
        previewImage: form.previewImage.trim(),
        description: form.description.trim(),
        link: form.link.trim(),
        preference: Number(form.preference) || 0,
        tags: form.tags
      });
      toast.success('Project updated! ✏️');
      onUpdated(res.data.data);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update project');
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }));

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[2500] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          className="glass-card w-full max-w-lg relative overflow-hidden"
          style={{ maxHeight: '90vh', overflowY: 'auto' }}
          initial={{ scale: 0.88, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
        >
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #7c3aed, var(--mint))' }} />
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="section-label">Admin · Edit</p>
                <h2 className="font-display font-800 text-xl" style={{ color: 'var(--text)' }}>Edit Project</h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{ background: 'var(--card)', color: 'var(--text-muted)' }}
              >✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: 'title',        label: 'Title',             placeholder: 'Project title',      required: true },
                { key: 'previewImage', label: 'Preview Image URL', placeholder: 'https://...',        required: true },
                { key: 'link',         label: 'Project Link',      placeholder: 'https://github.com' },
              ].map(({ key, label, placeholder, required }) => (
                <div key={key}>
                  <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                    {label} {required && <span style={{ color: 'var(--mint)' }}>*</span>}
                  </label>
                  <input className="glass-input" placeholder={placeholder} value={form[key]} onChange={set(key)} required={required} />
                </div>
              ))}

              <div>
                <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  Description <span style={{ color: 'var(--mint)' }}>*</span>
                </label>
                <textarea className="glass-input" rows={3} placeholder="Describe the project..." value={form.description} onChange={set('description')} required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>Preference Rank</label>
                  <input className="glass-input" type="number" min="0" placeholder="0" value={form.preference} onChange={set('preference')} />
                </div>
                <div>
                  <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>Tags (comma-separated)</label>
                  <input className="glass-input" placeholder="React, Node" value={form.tags} onChange={set('tags')} />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center">Cancel</button>
                <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                  {loading
                    ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    : '✏️ Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

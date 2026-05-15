import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import PageWrapper from '../components/PageWrapper.jsx';
import { PORTFOLIO, API_URL } from '../config.js';

const INITIAL = { title: '', preview: '', content: '', name: '', email: '' };

export default function Contact() {
  const [form, setForm]       = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);

  const set = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.preview.trim() || !form.content.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error('Invalid email address.');
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/messages`, form);
      toast.success("Message sent successfully! I'll get back to you soon 🚀");
      setSent(true);
      setForm(INITIAL);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "glass-input";

  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
          <p className="section-label">Let's talk</p>
          <h1 className="font-display font-800 mt-2" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: 'var(--text)' }}>
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Have a project in mind, a collaboration idea, or just want to say hello? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  className="glass-card p-10 text-center flex flex-col items-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-5"
                    style={{ background: 'rgba(0,255,163,0.12)', border: '1px solid rgba(0,255,163,0.3)' }}
                    animate={{ scale: [0.8, 1.1, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    ✓
                  </motion.div>
                  <h2 className="font-display font-700 text-xl mb-2" style={{ color: 'var(--text)' }}>Message Sent!</h2>
                  <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                    Thanks for reaching out. I'll reply as soon as possible.
                  </p>
                  <button onClick={() => setSent(false)} className="btn-ghost text-sm">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass-card p-8 space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Decoration bar */}
                  <div className="h-1 w-full rounded-full mb-6" style={{ background: 'linear-gradient(90deg, var(--mint), var(--violet))' }} />

                  {/* Required fields */}
                  <div>
                    <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      Subject / Title <span style={{ color: 'var(--mint)' }}>*</span>
                    </label>
                    <input
                      className={inputClass}
                      type="text"
                      placeholder="What's this about?"
                      value={form.title}
                      onChange={set('title')}
                      maxLength={200}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      Brief Summary / Preview <span style={{ color: 'var(--mint)' }}>*</span>
                    </label>
                    <input
                      className={inputClass}
                      type="text"
                      placeholder="One-line summary of your message"
                      value={form.preview}
                      onChange={set('preview')}
                      maxLength={500}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                      Full Message <span style={{ color: 'var(--mint)' }}>*</span>
                    </label>
                    <textarea
                      className={inputClass}
                      placeholder="Tell me more…"
                      value={form.content}
                      onChange={set('content')}
                      rows={5}
                      required
                    />
                  </div>

                  {/* Optional divider */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
                    <span className="text-xs" style={{ color: 'var(--text-faint)' }}>Optional details</span>
                    <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                        Your Name
                      </label>
                      <input
                        className={inputClass}
                        type="text"
                        placeholder="Jane Smith"
                        value={form.name}
                        onChange={set('name')}
                        maxLength={80}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-600 mb-1.5" style={{ color: 'var(--text-muted)' }}>
                        Your Email
                      </label>
                      <input
                        className={inputClass}
                        type="email"
                        placeholder="jane@example.com"
                        value={form.email}
                        onChange={set('email')}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center py-3"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      '📨 Send Message'
                    )}
                  </button>

                  <p className="text-xs text-center" style={{ color: 'var(--text-faint)' }}>
                    Messages are stored securely and emailed directly to me.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: contact info */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            {/* Direct email */}
            <div className="glass-card p-6">
              <p className="section-label mb-3">Reach me directly</p>
              <a
                href={`mailto:${PORTFOLIO.email}`}
                className="font-display font-700 text-base break-all transition-colors hover:text-[var(--mint)]"
                style={{ color: 'var(--text)' }}
              >
                {PORTFOLIO.email}
              </a>
              <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                I typically respond within 24–48 hours.
              </p>
            </div>

            {/* Social */}
            <div className="glass-card p-6">
              <p className="section-label mb-4">Find me online</p>
              <div className="space-y-3">
                {[
                  { label: 'GitHub',   href: PORTFOLIO.github,   icon: '⌥' },
                  { label: 'LinkedIn', href: PORTFOLIO.linkedin, icon: '◈' },
                  { label: 'Twitter',  href: PORTFOLIO.twitter,  icon: '◎' },
                ].map(({ label, href, icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm py-2 rounded-lg px-3 transition-all"
                    style={{ color: 'var(--text-muted)' }}
                    whileHover={{ x: 6, color: 'var(--mint)' }}
                  >
                    <span style={{ color: 'var(--mint)' }}>{icon}</span>
                    {label}
                    <span className="ml-auto" style={{ color: 'var(--text-faint)' }}>↗</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card p-6">
              <p className="section-label mb-3">Availability</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: '#00ffa3', boxShadow: '0 0 6px #00ffa3' }}>
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ background: '#00ffa3' }}
                    animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <span className="text-sm font-600" style={{ color: '#00ffa3' }}>Open to opportunities</span>
              </div>
              <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                Available for freelance projects, full-time roles, and open-source collaborations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}

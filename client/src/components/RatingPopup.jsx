import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { API_URL } from '../config.js';

const VALID_PAGES = ['home', 'about', 'skills', 'projects', 'contact'];
const DELAY_MS    = 12000; // show 12 s after page visit
const STORAGE_KEY = 'portfolio-rated-pages';

function StarRow({ value, hover, onChange, onHover, onLeave }) {
  return (
    <div className="flex gap-2 justify-center">
      {[1, 2, 3, 4, 5].map((n) => (
        <motion.button
          key={n}
          type="button"
          whileHover={{ scale: 1.25 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onChange(n)}
          onMouseEnter={() => onHover(n)}
          onMouseLeave={onLeave}
          className="text-3xl leading-none transition-colors duration-100"
          style={{ color: n <= (hover || value) ? '#00ffa3' : 'var(--text-faint)' }}
          aria-label={`Rate ${n} star${n !== 1 ? 's' : ''}`}
        >
          ★
        </motion.button>
      ))}
    </div>
  );
}

export default function RatingPopup({ pageName }) {
  const [visible, setVisible]   = useState(false);
  const [rating, setRating]     = useState(0);
  const [hover, setHover]       = useState(0);
  const [loading, setLoading]   = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const pageKey = VALID_PAGES.includes(pageName) ? pageName : null;

  const hasRated = useCallback(() => {
    try {
      const rated = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return !!rated[pageKey];
    } catch { return false; }
  }, [pageKey]);

  useEffect(() => {
    if (!pageKey || dismissed || hasRated()) return;

    const timer = setTimeout(() => {
      if (!hasRated()) setVisible(true);
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, [pageKey, dismissed, hasRated]);

  const dismiss = () => {
    setVisible(false);
    setDismissed(true);
  };

  const submit = async () => {
    if (!rating) return;
    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/ratings`, {
        pageName: pageKey,
        rating,
        sessionId: Math.random().toString(36).slice(2)
      });

      const rated = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      rated[pageKey] = rating;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rated));

      toast.success(`Thanks for rating the ${pageKey} page! ⭐`);
      setVisible(false);
      setDismissed(true);
    } catch {
      toast.error('Could not save rating — please try again.');
    } finally {
      setLoading(false);
    }
  };

  const labels = ['', 'Needs work', 'Could be better', 'Pretty good', 'Really nice', 'Absolutely love it!'];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-[1000] w-80 glass-card p-6 shadow-2xl"
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92 }}
          transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
        >
          {/* Close */}
          <button
            onClick={dismiss}
            className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs transition-colors"
            style={{ color: 'var(--text-muted)', background: 'var(--card)' }}
          >
            ✕
          </button>

          <div className="mb-4">
            <p className="section-label mb-1">Quick feedback</p>
            <h3 className="font-display font-700 text-base" style={{ color: 'var(--text)' }}>
              How's the <span className="gradient-text capitalize">{pageKey}</span> page?
            </h3>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              Completely optional · takes 2 seconds
            </p>
          </div>

          <StarRow
            value={rating}
            hover={hover}
            onChange={setRating}
            onHover={setHover}
            onLeave={() => setHover(0)}
          />

          <AnimatePresence mode="wait">
            {(hover || rating) ? (
              <motion.p
                key={hover || rating}
                className="text-center text-xs mt-2 font-medium"
                style={{ color: 'var(--mint)' }}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {labels[hover || rating]}
              </motion.p>
            ) : (
              <motion.p
                key="placeholder"
                className="text-center text-xs mt-2"
                style={{ color: 'var(--text-faint)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Tap a star to rate
              </motion.p>
            )}
          </AnimatePresence>

          <div className="flex gap-2 mt-4">
            <button onClick={dismiss} className="btn-ghost flex-1 py-2 text-xs justify-center">
              Skip
            </button>
            <button
              onClick={submit}
              disabled={!rating || loading}
              className="btn-primary flex-1 py-2 text-xs justify-center"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : 'Submit'}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

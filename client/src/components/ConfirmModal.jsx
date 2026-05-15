import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ConfirmModal({ title, message, onConfirm, onCancel, loading }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[3000] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onCancel()}
      >
        <motion.div
          className="glass-card w-full max-w-sm p-8 text-center"
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
        >
          <div
            className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center text-2xl"
            style={{ background: 'rgba(255,107,107,0.12)', border: '1px solid rgba(255,107,107,0.3)' }}
          >
            ⚠
          </div>
          <h3 className="font-display font-700 text-lg mb-2" style={{ color: 'var(--text)' }}>
            {title || 'Are you sure?'}
          </h3>
          <p className="text-sm mb-7" style={{ color: 'var(--text-muted)' }}>
            {message || 'This action cannot be undone.'}
          </p>
          <div className="flex gap-3">
            <button onClick={onCancel} className="btn-ghost flex-1 justify-center py-2.5">
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 py-2.5 rounded-xl font-700 text-sm flex items-center justify-center gap-2 transition-all"
              style={{
                background: 'rgba(255,107,107,0.15)',
                border: '1px solid rgba(255,107,107,0.4)',
                color: '#ff6b6b'
              }}
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : 'Delete'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const express = require('express');
const router = express.Router();
const Rating = require('../models/Rating');

// ── GET page ratings summary ────────────────────────────
router.get('/:pageName', async (req, res) => {
  try {
    const { pageName } = req.params;
    const ratings = await Rating.find({ pageName });

    const avg =
      ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
        : 0;

    res.json({
      success: true,
      data: {
        pageName,
        average: Math.round(avg * 10) / 10,
        count: ratings.length
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET all page ratings ────────────────────────────────
router.get('/', async (_req, res) => {
  try {
    const pages = ['home', 'about', 'skills', 'projects', 'contact'];
    const results = await Promise.all(
      pages.map(async (page) => {
        const ratings = await Rating.find({ pageName: page });
        const avg =
          ratings.length > 0
            ? ratings.reduce((s, r) => s + r.rating, 0) / ratings.length
            : 0;
        return { pageName: page, average: Math.round(avg * 10) / 10, count: ratings.length };
      })
    );
    res.json({ success: true, data: results });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── POST submit rating ──────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { pageName, rating, sessionId } = req.body;

    if (!pageName || !rating) {
      return res.status(400).json({ success: false, error: 'pageName and rating are required' });
    }

    const numRating = Number(rating);
    if (numRating < 1 || numRating > 5) {
      return res.status(400).json({ success: false, error: 'Rating must be between 1 and 5' });
    }

    const newRating = new Rating({ pageName, rating: numRating, sessionId });
    await newRating.save();

    res.status(201).json({ success: true, data: newRating, message: 'Rating submitted!' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// ── GET all projects ────────────────────────────────────
router.get('/', async (_req, res) => {
  try {
    const projects = await Project.find().sort({ preference: -1, rating: -1, createdAt: -1 });
    res.json({ success: true, data: projects, count: projects.length });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── GET single project ──────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── POST create project (admin only) ───────────────────
router.post('/', async (req, res) => {
  try {
    const { password, title, previewImage, description, link, preference, tags } = req.body;

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ success: false, error: 'Invalid admin password' });
    }

    const missing = [];
    if (!title?.trim()) missing.push('title');
    if (!previewImage?.trim()) missing.push('previewImage');
    if (!description?.trim()) missing.push('description');

    if (missing.length) {
      return res.status(400).json({
        success: false,
        error: `Missing required fields: ${missing.join(', ')}`
      });
    }

    const project = new Project({
      title: title.trim(),
      previewImage: previewImage.trim(),
      description: description.trim(),
      link: link?.trim() || '',
      preference: Number(preference) || 0,
      tags: Array.isArray(tags) ? tags : (tags ? [tags] : [])
    });

    await project.save();
    res.status(201).json({ success: true, data: project, message: 'Project created successfully!' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ── PUT edit project (admin only) ──────────────────────
router.put('/:id', async (req, res) => {
  try {
    const { password, title, previewImage, description, link, preference, tags } = req.body;

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ success: false, error: 'Invalid admin password' });
    }

    const missing = [];
    if (!title?.trim()) missing.push('title');
    if (!previewImage?.trim()) missing.push('previewImage');
    if (!description?.trim()) missing.push('description');

    if (missing.length) {
      return res.status(400).json({ success: false, error: `Missing required fields: ${missing.join(', ')}` });
    }

    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      {
        title: title.trim(),
        previewImage: previewImage.trim(),
        description: description.trim(),
        link: link?.trim() || '',
        preference: Number(preference) || 0,
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [])
      },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ success: false, error: 'Project not found' });
    res.json({ success: true, data: updated, message: 'Project updated successfully!' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ── PUT rate a project ──────────────────────────────────
router.put('/:id/rate', async (req, res) => {
  try {
    const { rating } = req.body;
    const numRating = Number(rating);

    if (!numRating || numRating < 1 || numRating > 5) {
      return res.status(400).json({ success: false, error: 'Rating must be between 1 and 5' });
    }

    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });

    const newCount = project.ratingCount + 1;
    const newRating = (project.rating * project.ratingCount + numRating) / newCount;

    project.rating = Math.round(newRating * 10) / 10;
    project.ratingCount = newCount;

    await project.save();
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── DELETE project (admin only) ─────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const { password } = req.body;

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ success: false, error: 'Invalid admin password' });
    }

    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });

    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;

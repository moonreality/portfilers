const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema(
  {
    pageName: {
      type: String,
      required: [true, 'Page name is required'],
      trim: true,
      enum: ['home', 'about', 'skills', 'projects', 'contact']
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    sessionId: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Rating', ratingSchema);

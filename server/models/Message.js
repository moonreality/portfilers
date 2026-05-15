const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters']
    },
    preview: {
      type: String,
      required: [true, 'Preview is required'],
      trim: true,
      maxlength: [500, 'Preview cannot exceed 500 characters']
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true
    },
    name: {
      type: String,
      trim: true,
      default: 'Anonymous'
    },
    email: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message: 'Invalid email format'
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);

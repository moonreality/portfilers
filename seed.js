/**
 * Seed script — populates MongoDB with demo projects.
 * Run: node server/seed.js
 */

require('dotenv').config({ path: './server/.env' });
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

const projectSchema = new mongoose.Schema(
  { title: String, previewImage: String, description: String, link: String, rating: Number, ratingCount: Number, preference: Number, tags: [String] },
  { timestamps: true }
);
const Project = mongoose.model('Project', projectSchema);

const DEMO_PROJECTS = [
  {
    title: 'AI-Powered Analytics Dashboard',
    previewImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    description: 'Real-time analytics platform powered by GPT-4, featuring live data visualizations, natural-language querying, and automated insight generation for business intelligence teams.',
    link: 'https://github.com',
    rating: 4.8,
    ratingCount: 24,
    preference: 5,
    tags: ['React', 'Node.js', 'OpenAI', 'MongoDB', 'Charts']
  },
  {
    title: 'E-Commerce Platform',
    previewImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    description: 'Full-featured e-commerce solution with product management, cart, Stripe payments, order tracking, and an admin CMS. Handles 10k+ daily active users.',
    link: 'https://github.com',
    rating: 4.5,
    ratingCount: 18,
    preference: 4,
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind']
  },
  {
    title: 'Real-Time Collaboration App',
    previewImage: 'https://images.unsplash.com/photo-1600267185393-e158a98703de?w=800&q=80',
    description: 'Multiplayer document editor with WebSocket-based real-time sync, operational transforms, presence indicators, and version history — like Notion meets Google Docs.',
    link: 'https://github.com',
    rating: 4.6,
    ratingCount: 11,
    preference: 3,
    tags: ['React', 'WebSockets', 'Redis', 'Docker']
  },
  {
    title: 'DevOps Monitoring Dashboard',
    previewImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    description: 'Kubernetes-native monitoring tool with Prometheus integration, custom alerting rules, log aggregation, and beautiful metric visualizations via Grafana embeds.',
    link: 'https://github.com',
    rating: 4.2,
    ratingCount: 7,
    preference: 2,
    tags: ['Go', 'Kubernetes', 'Prometheus', 'React']
  },
  {
    title: 'Open-Source UI Component Library',
    previewImage: 'https://images.unsplash.com/photo-1617040619263-41c5a9ca7521?w=800&q=80',
    description: 'Headless React component library with 50+ accessible, fully-typed components. Supports theming, dark mode, and ships with Storybook docs. 2k+ GitHub stars.',
    link: 'https://github.com',
    rating: 4.9,
    ratingCount: 42,
    preference: 1,
    tags: ['React', 'TypeScript', 'Storybook', 'Accessibility']
  },
  {
    title: 'Mobile Budget Tracker',
    previewImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    description: 'Cross-platform React Native app for expense tracking with OCR receipt scanning, AI-powered categorization, budget forecasting, and multi-currency support.',
    link: 'https://github.com',
    rating: 4.3,
    ratingCount: 15,
    preference: 0,
    tags: ['React Native', 'Expo', 'ML Kit', 'SQLite']
  }
];

async function seed() {
  try {
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB:', uri);

    const existing = await Project.countDocuments();
    if (existing > 0) {
      console.log(`ℹ️  ${existing} projects already exist. Skipping seed.`);
      console.log('   To re-seed, drop the projects collection first.');
      process.exit(0);
    }

    const docs = await Project.insertMany(DEMO_PROJECTS);
    console.log(`🌱 Seeded ${docs.length} demo projects successfully!`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();

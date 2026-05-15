import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Navbar from './components/Navbar.jsx';
import Loader from './components/Loader.jsx';
import RatingPopup from './components/RatingPopup.jsx';
import BackToTop from './components/BackToTop.jsx';
import AnimatedCursor from './components/AnimatedCursor.jsx';

const Home     = lazy(() => import('./pages/Home.jsx'));
const About    = lazy(() => import('./pages/About.jsx'));
const Skills   = lazy(() => import('./pages/Skills.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Contact  = lazy(() => import('./pages/Contact.jsx'));
const Admin    = lazy(() => import('./pages/Admin.jsx'));

const GrainOverlay = () => <div id="grain-overlay" aria-hidden="true" />;

const RATING_PAGES = new Set(['home', 'about', 'skills', 'projects', 'contact']);

function AnimatedRoutes() {
  const location = useLocation();
  const pageName = location.pathname.replace('/', '') || 'home';
  const showRating = RATING_PAGES.has(pageName);

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Suspense fallback={<Loader />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"         element={<Home />} />
            <Route path="/about"    element={<About />} />
            <Route path="/skills"   element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact"  element={<Contact />} />
            <Route path="/admin"    element={<Admin />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      {showRating && <RatingPopup pageName={pageName} />}
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <GrainOverlay />
        <AnimatedCursor />
        <AnimatedRoutes />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--surface)',
              color: 'var(--text)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '14px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            },
            success: { iconTheme: { primary: '#00ffa3', secondary: '#06060a' } },
            error:   { iconTheme: { primary: '#ff6b6b', secondary: '#06060a' } },
          }}
        />
      </BrowserRouter>
    </ThemeProvider>
  );
}

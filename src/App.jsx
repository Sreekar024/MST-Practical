import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import NotFound from './pages/NotFound';

// Lazy load pages for code splitting (improvement)
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));

export default function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      {/* Navigation Links */}
      <nav style={{ marginBottom: 20 }}>
        <Link to="/" style={{ marginRight: 20, textDecoration: 'none', color: '#0066cc' }}>
          Home
        </Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#0066cc' }}>
          About
        </Link>
      </nav>

      {/* Routes - displays components based on path */}
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          {/* 404 - Not Found Page (improvement) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

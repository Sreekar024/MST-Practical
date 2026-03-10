import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main style={{ textAlign: 'center', padding: 40 }}>
      <h1 style={{ fontSize: 48, color: '#e74c3c' }}>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link 
        to="/" 
        style={{
          display: 'inline-block',
          marginTop: 20,
          padding: '10px 20px',
          backgroundColor: '#3498db',
          color: 'white',
          textDecoration: 'none',
          borderRadius: 5,
          cursor: 'pointer'
        }}
      >
        Go Back Home
      </Link>
    </main>
  );
}

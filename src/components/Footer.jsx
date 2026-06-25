'use client';

/**
 * Footer.jsx
 * Application footer with developer info and Digital Heroes button.
 * The "Built for Digital Heroes" button label is mandatory and must NOT be changed.
 */

import React from 'react';
import Button from './Button';

export default function Footer() {
  const handleDigitalHeroes = () => {
    window.open('https://digitalheroesco.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="footer no-print">
      <div className="footer__content">
        <div className="footer__developer">
          <p className="footer__name">Sarthak Jain</p>
          <p className="footer__email">jsarthak900@example.com</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDigitalHeroes}
          id="digital-heroes-btn"
          className="footer__heroes-btn"
        >
          Built for Digital Heroes
        </Button>
      </div>
      <p className="footer__copyright">
        © {new Date().getFullYear()} GST Invoice Calculator. All rights reserved.
      </p>
    </footer>
  );
}

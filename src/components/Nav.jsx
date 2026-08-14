import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

/* ================================================================
   UNIFIED COLOR PALETTE (Matches Hero)
================================================================ */

const COLORS = {
  tealBlack: '#061F1E',
  tealDeep: '#082C2B',
  teal: '#0B3B3A',
  tealSoft: '#123F3C',
  tealLight: '#1B4A45',
  gold: '#C39A5A',
  goldLight: '#E2C48F',
  goldBright: '#F0D9A8',
  ivory: '#F4EFE5',
  ivoryDim: 'rgba(244,239,229,0.68)',
  muted: '#A9B5AD',
};

export default function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);

  // Smooth background transition using teal palette from hero
  const bg = useTransform(
    scrollY,
    [0, 500],
    ['rgba(6,31,30,0)', 'rgba(6,31,30,0.92)'] // Using tealBlack from hero
  );

  useMotionValueEvent(scrollY, 'change', (v) => setSolid(v > 40));

  return (
    <motion.header className="nav" style={{ background: bg }} data-solid={solid}>
      <a href="#hero" className="nav-mark">
        ✦ Pearl Aura
      </a>
      <nav className="nav-links">
        <a href="#about" className="eyebrow">The House</a>
        <a href="#craft" className="eyebrow">The Craft</a>
        <a href="#collections" className="eyebrow">Collections</a>
        <a href="#footer" className="eyebrow">Visit</a>
      </nav>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Inter:wght@300;400;500;600&display=swap');

        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem clamp(1.5rem, 5vw, 4rem);
          backdrop-filter: blur(0px);
          transition: backdrop-filter 0.4s ease, background 0.4s ease;
          font-family: 'Inter', sans-serif;
        }

        .nav[data-solid="true"] {
          backdrop-filter: blur(12px);
        }

        /* ============================================================
           BRAND NAME - Modern Elegance with Playfair Display
        ============================================================= */

        .nav-mark {
          font-family: 'Playfair Display', serif;
          font-size: 1.25rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--gold-bright, #F0D9A8);
          text-decoration: none;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-mark:hover {
          color: var(--gold-light, #E2C48F);
          transform: scale(1.02);
        }

        .nav-mark::before {
          content: '';
          display: inline-block;
          width: 2px;
          height: 1.2em;
          background: linear-gradient(to bottom, var(--gold-bright), transparent);
          opacity: 0.6;
        }

        /* ============================================================
           NAV LINKS
        ============================================================= */

        .nav-links {
          display: flex;
          gap: clamp(1rem, 3vw, 2.4rem);
          align-items: center;
        }

        .nav-links a {
          color: var(--ivory-dim, rgba(244,239,229,0.68));
          font-size: 0.7rem;
          font-weight: 400;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.25s ease;
          position: relative;
          padding: 0.3rem 0;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--gold-bright, #F0D9A8);
          transition: width 0.3s ease;
        }

        .nav-links a:hover {
          color: var(--gold-bright, #F0D9A8);
          opacity: 1;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        /* ============================================================
           RESPONSIVE
        ============================================================= */

        @media (max-width: 640px) {
          .nav-links {
            display: none;
          }

          .nav-mark {
            font-size: 1.1rem;
          }

          .nav-mark::before {
            height: 0.9em;
          }
        }

        @media (max-width: 430px) {
          .nav {
            padding: 1rem clamp(1rem, 4vw, 1.5rem);
          }

          .nav-mark {
            font-size: 1rem;
          }
        }

        /* ============================================================
           REDUCED MOTION
        ============================================================= */

        @media (prefers-reduced-motion: reduce) {
          .nav-mark {
            transition: none;
          }
          .nav-mark:hover {
            transform: none;
          }
          .nav-links a::after {
            transition: none;
          }
        }
      `}</style>
    </motion.header>
  );
}
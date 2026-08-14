import { motion } from 'framer-motion';

const items = [
  { name: 'Rings', desc: 'Solitaires, stacks & the odd signet.', tone: '1' },
  { name: 'Necklaces', desc: 'Pendants weighted to sit just right.', tone: '2' },
  { name: 'Earrings', desc: 'From hoops to hand-set drops.', tone: '3' },
  { name: 'Bracelets', desc: 'Chain and cuff, built to layer.', tone: '4' },
];

export default function Collections() {
  return (
    <section id="collections" className="collections">
      <div className="col-head">
        <span className="eyebrow col-eyebrow">Collections</span>
        <h2 className="col-title">Choose your <span className="gold-text">gold</span></h2>
        <p className="col-subtitle">Four ways to wear our signature pieces</p>
      </div>

      <div className="col-grid">
        {items.map((it, i) => (
          <motion.a
            href="#"
            className="col-card"
            data-tone={it.tone}
            key={it.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 0.8, 0.24, 1], delay: i * 0.1 }}
            whileHover={{ y: -12, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="col-card-glow" />
            <div className="col-card-gold-accent" />
            <span className="col-card-number">0{i + 1}</span>
            <span className="col-card-name">{it.name}</span>
            <span className="col-card-desc">{it.desc}</span>
            <span className="eyebrow col-card-cta">Explore →</span>
          </motion.a>
        ))}
      </div>

      <style>{`
        .collections {
          position: relative;
          z-index: 3;
          background: var(--ivory);
          color: var(--ink);
          padding: clamp(4rem, 9vw, 7rem) clamp(1.5rem, 6vw, 5rem);
          border-top: 1px solid rgba(201, 161, 91, 0.15);
          border-bottom: 1px solid rgba(201, 161, 91, 0.15);
        }

        .col-head {
          max-width: 72rem;
          margin: 0 auto 3.5rem;
          text-align: center;
        }

        .col-eyebrow {
          display: inline-block;
          margin-bottom: 0.75rem;
          color: var(--gold);
          letter-spacing: 0.4em;
          font-size: 0.75rem;
        }

        .col-title {
          font-size: clamp(2.4rem, 4.5vw, 3.2rem);
          color: var(--teal-deep);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .col-title .gold-text {
          background: linear-gradient(135deg, #C9A15B, #E7CA86, #C9A15B);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .col-subtitle {
          font-family: 'Jost', sans-serif;
          font-size: 1rem;
          color: var(--teal-soft);
          margin-top: 0.5rem;
          font-weight: 300;
          letter-spacing: 0.06em;
        }

        .col-grid {
          max-width: 72rem;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .col-card {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          background: var(--teal-deep);
          border-radius: 8px;
          padding: 2.4rem 1.8rem 2rem;
          min-height: 16rem;
          color: var(--ivory);
          cursor: pointer;
          border: 1px solid rgba(201, 161, 91, 0.12);
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
          text-decoration: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }

        .col-card:hover {
          border-color: rgba(201, 161, 91, 0.4);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3), 0 0 60px rgba(201, 161, 91, 0.06);
        }

        .col-card-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(70% 60% at 30% 20%, rgba(231, 202, 134, 0.15), rgba(5, 47, 45, 0) 75%);
          pointer-events: none;
        }

        .col-card-gold-accent {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          opacity: 0.3;
          transition: opacity 0.4s ease, height 0.4s ease;
        }

        .col-card:hover .col-card-gold-accent {
          opacity: 1;
          height: 3px;
        }

        .col-card-number {
          font-family: 'Cinzel', serif;
          font-size: 0.65rem;
          color: var(--gold);
          opacity: 0.5;
          letter-spacing: 0.15em;
          position: relative;
          z-index: 1;
          margin-bottom: 0.3rem;
        }

        .col-card-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.8rem;
          font-weight: 500;
          position: relative;
          z-index: 1;
          letter-spacing: 0.02em;
          line-height: 1.1;
        }

        .col-card-desc {
          font-size: 0.88rem;
          color: rgba(244, 239, 227, 0.7);
          position: relative;
          z-index: 1;
          max-width: 20ch;
          font-weight: 300;
          line-height: 1.4;
          margin-top: 0.1rem;
        }

        .col-card-cta {
          margin-top: auto;
          color: var(--gold-bright);
          position: relative;
          z-index: 1;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: gap 0.3s ease;
        }

        .col-card:hover .col-card-cta {
          gap: 0.9rem;
        }

        .col-card-cta::after {
          content: '→';
          font-size: 1.1rem;
          transition: transform 0.3s ease;
        }

        .col-card:hover .col-card-cta::after {
          transform: translateX(4px);
        }

        @media (max-width: 900px) {
          .col-grid {
            grid-template-columns: 1fr 1fr;
          }

          .col-card {
            min-height: 14rem;
            padding: 2rem 1.5rem 1.6rem;
          }
        }

        @media (max-width: 560px) {
          .col-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .col-card {
            min-height: 12rem;
            padding: 1.8rem 1.5rem 1.4rem;
          }

          .col-head {
            margin-bottom: 2.5rem;
          }

          .col-subtitle {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
}
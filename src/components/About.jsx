import { motion } from 'framer-motion';

const stats = [
  { label: 'Founded', value: '2014' },
  { label: 'Stones set by hand', value: '100%' },
  { label: 'Atelier', value: 'Lahore' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-grid">
        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="eyebrow about-eyebrow">The House</p>
          <h2 className="about-title">
            Where restraint <em>meets</em> radiance.
          </h2>
          <p className="about-text">
            Pearl Aura began at a single bench, with a single idea: that gold
            should be worn the way it was mined — warm, unhurried, a little
            imperfect. Every piece that leaves our atelier is shaped by hand,
            set stone by stone, and finished only when it catches light the
            way its wearer does.
          </p>
          <p className="about-text">
            We work in small batches, not collections of thousands. That
            means longer waits, and rings that don't look like anyone
            else's.
          </p>
        </motion.div>

        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        >
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="eyebrow stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .about {
          position: relative;
          z-index: 3;
          background: var(--ivory);
          color: var(--ink);
          padding: clamp(5rem, 12vw, 10rem) clamp(2rem, 8vw, 6rem) clamp(6rem, 12vw, 10rem);
        }
        
        .about-grid {
          max-width: 80rem;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.4fr 0.9fr;
          gap: clamp(3rem, 8vw, 8rem);
          align-items: start;
        }
        
        .about-eyebrow {
          color: var(--gold-line);
          margin-bottom: 1.6rem;
          display: block;
          font-size: clamp(0.95rem, 2vw, 1.15rem);
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        
        .about-title {
          font-size: clamp(2.8rem, 5.5vw, 4.2rem);
          line-height: 1.1;
          margin-bottom: 2rem;
          max-width: 18ch;
          font-weight: 600;
          color: var(--ink);
        }
        
        .about-title em {
          color: var(--maroon-deep);
          font-style: italic;
          font-weight: 700;
        }
        
        .about-text {
          font-size: clamp(1.15rem, 2.4vw, 1.35rem);
          line-height: 1.85;
          color: #3a2a27;
          max-width: 38rem;
          font-weight: 400;
          letter-spacing: 0.01em;
        }
        
        .about-text + .about-text {
          margin-top: 1.4rem;
        }
        
        .about-stats {
          display: flex;
          flex-direction: column;
          gap: 2.8rem;
          border-left: 2px solid rgba(85, 0, 0, 0.25);
          padding-left: clamp(2rem, 4vw, 3rem);
          margin-top: 0.6rem;
        }
        
        .stat {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .stat-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3.2rem, 6vw, 4.5rem);
          color: var(--maroon-deep);
          font-weight: 700;
          line-height: 1;
        }
        
        .stat-label {
          color: #5a4a43;
          font-size: clamp(1rem, 2vw, 1.2rem);
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: clamp(2.5rem, 6vw, 5rem);
          }
          
          .about-stats {
            border-left: none;
            border-top: 2px solid rgba(85, 0, 0, 0.25);
            padding-left: 0;
            padding-top: 2.5rem;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 3rem;
          }
          
          .about-title {
            max-width: 22ch;
          }
        }
        
        @media (max-width: 600px) {
          .about-stats {
            flex-direction: column;
            gap: 2.5rem;
          }
          
          .about {
            padding: clamp(4rem, 10vw, 7rem) clamp(1.5rem, 5vw, 4rem);
          }
        }
      `}</style>
    </section>
  );
}
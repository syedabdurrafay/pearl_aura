import { motion } from 'framer-motion';

const steps = [
  { n: '01', title: 'Sketch', text: 'Every ring starts on paper — proportions, stone weight, the wearer\'s hand.' },
  { n: '02', title: 'Carve', text: 'A wax model is hand-carved to the sketch, then checked against the finger it will fit.' },
  { n: '03', title: 'Cast', text: 'The wax is cast in gold at 1064°C, one mould, one ring, no shortcuts.' },
  { n: '04', title: 'Set', text: 'Stones are set under a loupe, prong by prong, until the light sits evenly.' },
  { n: '05', title: 'Polish', text: 'A final hand-polish brings up the warmth gold only has when it\'s finished slowly.' },
];

export default function Craft() {
  return (
    <section id="craft" className="craft">
      <div className="craft-head">
        <p className="eyebrow craft-eyebrow">The Craft</p>
        <h2 className="craft-title">Five steps, one ring</h2>
      </div>

      <div className="craft-line">
        {steps.map((s, i) => (
          <motion.div
            className="craft-step"
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.12 }}
          >
            <span className="craft-num">{s.n}</span>
            <h3 className="craft-step-title">{s.title}</h3>
            <p className="craft-step-text">{s.text}</p>
          </motion.div>
        ))}
      </div>

      <style>{`
        .craft{
          position:relative; z-index:3;
          background: var(--maroon-black);
          color: var(--ivory);
          padding: clamp(4rem, 9vw, 7rem) clamp(1.5rem, 6vw, 5rem);
        }
        .craft-head{ max-width:72rem; margin:0 auto 3.5rem; }
        .craft-eyebrow{ color: var(--gold-bright); margin-bottom:1rem; display:block; }
        .craft-title{ font-size: clamp(2rem, 4vw, 2.8rem); color: var(--ivory); }
        .craft-line{
          max-width:72rem; margin:0 auto;
          display:grid; grid-template-columns: repeat(5, 1fr); gap:1.5rem;
          position:relative;
        }
        .craft-line::before{
          content:''; position:absolute; top:1.35rem; left:0; right:0; height:1px;
          background: linear-gradient(90deg, rgba(201,162,75,0), rgba(201,162,75,0.55), rgba(201,162,75,0));
        }
        .craft-step{ position:relative; padding-top:0; }
        .craft-num{
          display:block; font-family:'Cormorant Garamond', serif; font-style:italic;
          font-size:1.5rem; color: var(--gold-bright); margin-bottom:1.4rem;
        }
        .craft-step-title{ font-size:1.4rem; margin-bottom:0.6rem; color: var(--ivory); }
        .craft-step-text{ font-size:0.92rem; line-height:1.6; color: var(--ivory-dim); opacity:0.75; }
        @media (max-width: 900px){
          .craft-line{ grid-template-columns: 1fr 1fr; }
          .craft-line::before{ display:none; }
        }
        @media (max-width: 560px){
          .craft-line{ grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow footer-mark">Pear Aura</p>
          <p className="footer-line">Gold &amp; garnet, cast by hand in Lahore.</p>
        </div>
        <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
          <label className="eyebrow footer-label" htmlFor="footer-email">Join the list</label>
          <div className="footer-input-row">
            <input id="footer-email" type="email" placeholder="you@example.com" required />
            <button type="submit">Sign up</button>
          </div>
        </form>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Pear Aura</span>
        <div className="footer-links">
          <a href="#hero">The House</a>
          <a href="#craft">The Craft</a>
          <a href="#collections">Collections</a>
        </div>
      </div>

      <style>{`
        .footer{
          position:relative; z-index:3;
          background: var(--maroon-black);
          color: var(--ivory);
          padding: clamp(3rem, 7vw, 5rem) clamp(1.5rem, 6vw, 5rem) 2rem;
          border-top: 1px solid rgba(201,162,75,0.25);
        }
        .footer-top{
          max-width:72rem; margin:0 auto;
          display:flex; justify-content:space-between; align-items:flex-end; gap:2rem;
          flex-wrap:wrap;
          padding-bottom: 3rem;
        }
        .footer-mark{ color: var(--gold-bright); margin-bottom:0.8rem; display:block; }
        .footer-line{ color: var(--ivory-dim); opacity:0.75; font-size:0.95rem; }
        .footer-label{ color: var(--ivory-dim); opacity:0.75; margin-bottom:0.7rem; display:block; }
        .footer-input-row{ display:flex; }
        .footer-input-row input{
          background:transparent; border:none; border-bottom:1px solid rgba(246,239,225,0.35);
          color: var(--ivory); padding: 0.5rem 0.2rem; font-family:'Jost', sans-serif; font-size:0.95rem;
          min-width:15rem; outline:none;
        }
        .footer-input-row input:focus{ border-color: var(--gold-bright); }
        .footer-input-row button{
          background:none; border:none; border-bottom:1px solid transparent;
          color: var(--gold-bright); font-family:'Cinzel', serif; letter-spacing:0.12em;
          font-size:0.78rem; padding: 0.5rem 0 0.5rem 1rem; text-transform:uppercase;
        }
        .footer-input-row button:hover{ border-color: var(--gold-bright); }
        .footer-bottom{
          max-width:72rem; margin:0 auto;
          display:flex; justify-content:space-between; flex-wrap:wrap; gap:1rem;
          padding-top:1.6rem; border-top: 1px solid rgba(246,239,225,0.12);
          font-size:0.8rem; color: var(--ivory-dim); opacity:0.6;
        }
        .footer-links{ display:flex; gap:1.6rem; }
        .footer-links a:hover{ color: var(--gold-bright); opacity:1; }
      `}</style>
    </footer>
  );
}

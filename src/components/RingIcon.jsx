export default function RingIcon({ className }) {
  return (
    <svg
      viewBox="0 0 420 460"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Golden pear-cut ring"
    >
      <defs>
        {/* ── Band outer gradient — rich warm gold ── */}
        <linearGradient id="bandMain" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#fceea8" />
          <stop offset="18%"  stopColor="#e8c45a" />
          <stop offset="38%"  stopColor="#b8861a" />
          <stop offset="55%"  stopColor="#f5d96a" />
          <stop offset="72%"  stopColor="#c49b30" />
          <stop offset="88%"  stopColor="#f0dc8e" />
          <stop offset="100%" stopColor="#a07520" />
        </linearGradient>

        {/* ── Band inner shadow ── */}
        <linearGradient id="bandShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#7a5a10" stopOpacity="0.6" />
          <stop offset="40%"  stopColor="#c9921c" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#f3dfa0" stopOpacity="0.0" />
        </linearGradient>

        {/* ── Band highlight strip ── */}
        <linearGradient id="bandHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#fff" stopOpacity="0" />
          <stop offset="35%"  stopColor="#fff" stopOpacity="0.28" />
          <stop offset="65%"  stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>

        {/* ── Pear-cut gem gradient ── */}
        <radialGradient id="gemMain" cx="32%" cy="22%" r="78%">
          <stop offset="0%"   stopColor="#fff9d4" />
          <stop offset="14%"  stopColor="#fde96a" />
          <stop offset="35%"  stopColor="#f0b800" />
          <stop offset="58%"  stopColor="#b87c00" />
          <stop offset="80%"  stopColor="#7a4f00" />
          <stop offset="100%" stopColor="#3d2500" />
        </radialGradient>

        {/* ── Gem face shimmer ── */}
        <linearGradient id="gemShimmer" x1="0%" y1="0%" x2="60%" y2="100%">
          <stop offset="0%"   stopColor="#fff" stopOpacity="0.55" />
          <stop offset="50%"  stopColor="#fde96a" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>

        {/* ── Gem side facet ── */}
        <linearGradient id="gemFacet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#fde96a" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#7a4f00" stopOpacity="0.5" />
        </linearGradient>

        {/* ── Prong gold ── */}
        <linearGradient id="prongGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#fceea8" />
          <stop offset="50%"  stopColor="#c9921c" />
          <stop offset="100%" stopColor="#7a5a10" />
        </linearGradient>

        {/* ── Drop shadow under band ── */}
        <filter id="bandDrop" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#0a0004" floodOpacity="0.55" />
        </filter>

        {/* ── Gem glow ── */}
        <filter id="gemGlow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>

        {/* ── Mask punches inner hole in band ── */}
        <mask id="holeMask">
          <rect width="420" height="460" fill="white" />
          <ellipse cx="210" cy="296" rx="100" ry="48" fill="black" />
        </mask>
      </defs>

      {/* ── Floating shadow beneath ring ── */}
      <ellipse cx="210" cy="380" rx="130" ry="22"
        fill="#000" opacity="0.22"
        style={{ filter:'blur(18px)' }} />

      {/* ── Ring band (outer ellipse with hole punched) ── */}
      <g filter="url(#bandDrop)">
        <g mask="url(#holeMask)">
          {/* outer fill */}
          <ellipse cx="210" cy="296" rx="152" ry="76" fill="url(#bandMain)" />
          {/* inner shadow overlay */}
          <ellipse cx="210" cy="296" rx="152" ry="76" fill="url(#bandShadow)" />
          {/* top highlight streak */}
          <ellipse cx="210" cy="260" rx="110" ry="18" fill="url(#bandHighlight)" opacity="0.6" />
          {/* edge rim line */}
          <ellipse cx="210" cy="296" rx="152" ry="76" fill="none"
            stroke="#f3dfa0" strokeWidth="2.5" opacity="0.45" />
          {/* inner rim */}
          <ellipse cx="210" cy="296" rx="100" ry="48" fill="none"
            stroke="#c9921c" strokeWidth="1.5" opacity="0.5" />
        </g>
      </g>

      {/* ── Setting collar (tube below gem) ── */}
      <path
        d="M162 228 Q158 248 162 270 Q210 282 258 270 Q262 248 258 228 Q210 218 162 228 Z"
        fill="url(#prongGold)"
        stroke="#a07520" strokeWidth="1.2" opacity="0.95"
      />
      {/* collar highlight */}
      <path
        d="M172 230 Q210 222 248 230 Q210 226 172 230 Z"
        fill="#fceea8" opacity="0.4"
      />

      {/* ── Six prongs around the gem ── */}
      {[
        "M204 96 L200 128 L210 128 L210 96 Z",
        "M216 96 L210 128 L220 128 L220 96 Z",
        "M153 148 L162 176 L170 172 L162 144 Z",
        "M257 144 L262 172 L270 170 L265 144 Z",
        "M163 205 L166 228 L176 226 L173 205 Z",
        "M247 205 L247 228 L257 226 L257 205 Z",
      ].map((d, i) => (
        <path key={i} d={d} fill="url(#prongGold)" stroke="#a07520" strokeWidth="0.8" />
      ))}

      {/* ── Pear-cut gem body ── */}
      <g filter="url(#gemGlow)">
        {/* main gem shape — pear pointing upward */}
        <path
          d="M210,72 C235,72 262,96 266,130 C270,160 254,192 210,220 C166,192 150,160 154,130 C158,96 185,72 210,72 Z"
          fill="url(#gemMain)"
          stroke="#c9921c" strokeWidth="2.2"
        />
        {/* shimmer overlay */}
        <path
          d="M210,72 C235,72 262,96 266,130 C270,160 254,192 210,220 C166,192 150,160 154,130 C158,96 185,72 210,72 Z"
          fill="url(#gemShimmer)"
        />
        {/* internal facet lines */}
        <line x1="210" y1="72"  x2="210" y2="220" stroke="#fde96a" strokeWidth="0.8" opacity="0.35"/>
        <line x1="155" y1="128" x2="266" y2="128" stroke="#fde96a" strokeWidth="0.8" opacity="0.28"/>
        <line x1="210" y1="72"  x2="154" y2="160" stroke="#fde96a" strokeWidth="0.6" opacity="0.2"/>
        <line x1="210" y1="72"  x2="266" y2="160" stroke="#fde96a" strokeWidth="0.6" opacity="0.2"/>
        <line x1="154" y1="130" x2="210" y2="220" stroke="#fde96a" strokeWidth="0.6" opacity="0.18"/>
        <line x1="266" y1="130" x2="210" y2="220" stroke="#fde96a" strokeWidth="0.6" opacity="0.18"/>
        {/* bright catch-light — oval glint top-left */}
        <ellipse cx="188" cy="108" rx="16" ry="9"
          fill="white" opacity="0.42" transform="rotate(-28 188 108)" />
        <ellipse cx="183" cy="103" rx="6" ry="3.5"
          fill="white" opacity="0.75" transform="rotate(-28 183 103)" />
      </g>

      {/* ── Sparkles ── */}
      {/* large top-right */}
      <g className="ring-sparkle" style={{ transformOrigin: '302px 100px' }}>
        <path d="M302,82 L306,100 L324,104 L306,108 L302,126 L298,108 L280,104 L298,100 Z"
          fill="#fde96a" />
        <path d="M302,88 L304.5,100 L313,102.5 L304.5,105 L302,117 L299.5,105 L291,102.5 L299.5,100 Z"
          fill="#fff" opacity="0.6" />
      </g>
      {/* small left sparkle */}
      <g className="ring-sparkle" style={{ transformOrigin: '118px 155px', animationDelay:'0.9s' }}>
        <path d="M118,146 L120.5,155 L130,157.5 L120.5,160 L118,169 L115.5,160 L106,157.5 L115.5,155 Z"
          fill="#f3dfa0" />
      </g>
      {/* tiny bottom sparkle */}
      <g className="ring-sparkle" style={{ transformOrigin: '320px 245px', animationDelay:'1.4s' }}>
        <path d="M320,239 L321.8,245 L328,246.8 L321.8,248.6 L320,255 L318.2,248.6 L312,246.8 L318.2,245 Z"
          fill="#fde96a" opacity="0.8" />
      </g>
    </svg>
  );
}

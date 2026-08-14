import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

const COLORS = {
  tealBlack: '#061F1E',
  teal: '#0B3B3A',
  tealSoft: '#123F3C',
  goldLight: '#E2C48F',
  ivory: '#F4EFE5',
  ivoryDim: 'rgba(244,239,229,0.68)',
};

function ArchitecturalGrid() {
  return (
    <div className="architectural-grid">
      <div className="grid-circle grid-circle-one" />
      <div className="grid-circle grid-circle-two" />
      <div className="grid-line grid-horizontal-one" />
      <div className="grid-line grid-horizontal-two" />
      <div className="grid-line grid-vertical-one" />
      <div className="grid-line grid-vertical-two" />
      <div className="grid-cross cross-one" />
      <div className="grid-cross cross-two" />
    </div>
  );
}

function GoldOrnament({ className = '' }) {
  return (
    <svg className={`gold-ornament ${className}`} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <circle cx="60" cy="60" r="27" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
      <path d="M60 8V112" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
      <path d="M8 60H112" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
      <path d="M24 24L96 96" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
      <path d="M96 24L24 96" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
      <circle cx="60" cy="60" r="3" fill="currentColor" />
    </svg>
  );
}

function LadiesWatch({ reducedMotion = false }) {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const milliseconds = time.getMilliseconds();

  const smoothSeconds = seconds + milliseconds / 1000;
  const hourAngle = ((hours % 12) * 30) + minutes * 0.5;
  const minuteAngle = minutes * 6 + smoothSeconds * 0.1;
  const secondAngle = smoothSeconds * 6;

  const date = String(time.getDate()).padStart(2, '0');
  const month = time.toLocaleString('en-US', { month: 'short' });
  const year = time.getFullYear();

  return (
    <div className="watch-container">
      <div className="watch-bracelet">
        <div className="bracelet-side bracelet-side-left" />
        <div className="bracelet-side bracelet-side-right" />
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className={`bracelet-link bracelet-link-${i}`} />
        ))}
      </div>

      <div className="watch-body">
        <div className="watch-shadow" />
        <div className="watch-case">
          <div className="watch-bezel">
            <div className="bezel-highlight" />
            <div className="bezel-shadow" />
            <div className="bezel-stones">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  className="bezel-stone"
                  style={{ transform: `rotate(${i * 15}deg) translateY(-48%)` }}
                />
              ))}
            </div>
          </div>

          <div className="watch-dial">
            <div className="dial-inner-shadow" />
            <div className="dial-glow" />

            <div className="watch-markers">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`watch-marker ${i % 3 === 0 ? 'major-marker' : ''}`}
                  style={{ transform: `rotate(${i * 30}deg)` }}
                >
                  <span />
                </div>
              ))}
            </div>

            <div className="minute-track">
              {Array.from({ length: 60 }).map((_, i) => (
                <span
                  key={i}
                  className={`minute-marker ${i % 5 === 0 ? 'major' : ''}`}
                  style={{ transform: `rotate(${i * 6}deg)` }}
                />
              ))}
            </div>

            <div className="watch-brand">PEARL</div>
            <div className="watch-brand-sub">AURA</div>

            <div className="date-window"><span>{date}</span></div>

            <div className="dial-jewel">
              <div className="jewel-outer" />
              <div className="jewel-inner">
                <div className="jewel-highlight" />
              </div>
            </div>

            <motion.div
              className="real-watch-hand hour-hand"
              style={{ rotate: reducedMotion ? 0 : hourAngle }}
            >
              <div className="hour-hand-shape" />
            </motion.div>

            <motion.div
              className="real-watch-hand minute-hand"
              style={{ rotate: reducedMotion ? 0 : minuteAngle }}
            >
              <div className="minute-hand-shape" />
            </motion.div>

            <motion.div
              className="real-watch-hand second-hand"
              style={{ rotate: reducedMotion ? 0 : secondAngle }}
            >
              <div className="second-hand-shape" />
              <div className="second-counterweight" />
            </motion.div>

            <div className="watch-center">
              <div className="center-outer-ring" />
              <div className="center-gem"><div /></div>
            </div>

            <div className="small-subdial">
              <div className="subdial-ring" />
              <div className="subdial-marker subdial-marker-top" />
              <div className="subdial-marker subdial-marker-bottom" />
              <motion.div className="subdial-hand" style={{ rotate: reducedMotion ? 0 : smoothSeconds * 6 }} />
              <div className="subdial-center" />
            </div>

            <div className="automatic-label">AUTOMATIC</div>

            <div className="watch-crystal">
              <motion.div
                className="crystal-light-sweep"
                animate={reducedMotion ? {} : { x: ['-120%', '160%'], opacity: [0, 0.45, 0] }}
                transition={{ duration: 7, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
              />
              <div className="crystal-reflection-one" />
              <div className="crystal-reflection-two" />
            </div>
          </div>
        </div>

        <div className="watch-crown">
          <div className="crown-top" />
          <div className="crown-body">
            <span /><span /><span />
          </div>
          <div className="crown-bottom" />
        </div>
      </div>

      <div className="watch-time-label">
        <span className="live-dot" />
        <span>PAKISTAN STANDARD TIME</span>
      </div>

      <div className="watch-digital-time">
        {time.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
      </div>

      <div className="watch-date-label">
        {month.toUpperCase()} {date}, {year}
      </div>
    </div>
  );
}

function GoldParticle({ top, left, delay = 0, size = 2 }) {
  return (
    <motion.span
      className="gold-particle"
      style={{ top, left, width: size, height: size }}
      animate={{ opacity: [0.1, 0.7, 0.1], y: [-8, 8, -8] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

function LightReflection() {
  return (
    <motion.div
      className="light-reflection"
      animate={{ x: ['-120%', '180%'], opacity: [0, 0.35, 0] }}
      transition={{ duration: 8, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
    />
  );
}

export default function Hero() {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] });

  const background = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [
    COLORS.tealBlack,
    COLORS.teal,
    COLORS.tealSoft,
    '#EAE4D8',
  ]);

  const ringScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.85, 1, 0.35]);
  const ringY = useTransform(scrollYProgress, [0, 0.45, 1], [0, -30, 460]);
  const ringX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 15, 150]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-8, 25]);
  const ringOpacity = useTransform(scrollYProgress, [0.72, 0.95], [1, 0]);

  const contentOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, -90]);
  const backgroundPatternOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const editorialTextY = useTransform(scrollYProgress, [0, 0.8], [0, -220]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 90, damping: 22, mass: 0.7 };

  const parallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), springConfig);
  const parallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-15, 15]), springConfig);
  const ringTiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const ringTiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section ref={wrapRef} className="luxury-hero">
      <motion.div
        ref={stageRef}
        className="luxury-hero-stage"
        style={{ backgroundColor: background }}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        <div className="ambient-light ambient-light-one" />
        <div className="ambient-light ambient-light-two" />
        <div className="ambient-light ambient-light-three" />
        <div className="hero-grain" />

        <motion.div
          className="background-pattern"
          style={{ opacity: backgroundPatternOpacity, x: parallaxX, y: parallaxY }}
        >
          <ArchitecturalGrid />
        </motion.div>

        <motion.div className="editorial-brand" style={{ y: editorialTextY }}>
          PEARL AURA
        </motion.div>
        <div className="editorial-number">01</div>
        <div className="editorial-year">MMXXVI</div>

        <GoldOrnament className="ornament-left" />
        <GoldOrnament className="ornament-right" />

        {[
          { top: '18%', left: '14%', size: 3, delay: 0 },
          { top: '28%', left: '38%', size: 2, delay: 1 },
          { top: '72%', left: '20%', size: 3, delay: 2 },
          { top: '76%', left: '74%', size: 2, delay: 0.5 },
          { top: '20%', left: '83%', size: 2, delay: 1.5 },
        ].map((p, i) => (
          <GoldParticle key={i} {...p} />
        ))}

        <LightReflection />

        <motion.div
          className="jewellery-stage"
          style={{ x: ringX, y: ringY, scale: ringScale, rotate: ringRotate, opacity: ringOpacity }}
        >
          <motion.div
            className="jewellery-parallax"
            style={{ rotateX: ringTiltX, rotateY: ringTiltY }}
            animate={prefersReducedMotion ? {} : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <LadiesWatch reducedMotion={prefersReducedMotion} />
          </motion.div>
        </motion.div>

        <motion.div className="luxury-content" style={{ opacity: contentOpacity, y: contentY }}>
          <motion.div
            className="content-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            THE ART OF JEWELLERY
          </motion.div>

          <motion.h1
            className="luxury-title"
            initial={{ opacity: 0, y: 35, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            <span>Timeless</span>
            <span>Elegance</span>
            <span>in detail.</span>
          </motion.h1>

          <motion.div
            className="title-line"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          />

          <motion.p
            className="luxury-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95 }}
          >
            Where masterful watchmaking meets fine jewellery — each piece crafted to capture light and time in perfect harmony.
          </motion.p>

          <motion.button
            className="luxury-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            <span>Explore Collection</span>
            <span className="button-circle">↗</span>
          </motion.button>
        </motion.div>

        <div className="hero-bottom-left">
          <span>EST. 2026</span>
          <span className="bottom-divider" />
          <span>FINE JEWELLERY & WATCHES</span>
        </div>

        <motion.div className="scroll-indicator" style={{ opacity: scrollIndicatorOpacity }}>
          <span>SCROLL TO DISCOVER</span>
          <div className="scroll-line">
            <motion.div
              animate={{ y: ['-100%', '300%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </motion.div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Manrope:wght@300;400;500;600&display=swap');

        .luxury-hero {
          position: relative;
          height: 270vh;
          --teal-black: #061F1E;
          --teal-deep: #082C2B;
          --teal: #0B3B3A;
          --teal-soft: #123F3C;
          --gold: #C39A5A;
          --gold-light: #E2C48F;
          --ivory: #F4EFE5;
          --ivory-dim: rgba(244,239,229,0.68);
          font-family: 'Manrope', sans-serif;
        }

        .luxury-hero-stage {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          isolation: isolate;
          perspective: 1800px;
        }

        .ambient-light {
          position: absolute;
          pointer-events: none;
          filter: blur(20px);
        }

        .ambient-light-one {
          width: 55vw;
          height: 55vw;
          left: -20vw;
          top: 5vh;
          background: radial-gradient(circle, rgba(48,117,105,0.22), transparent 68%);
        }

        .ambient-light-two {
          width: 45vw;
          height: 45vw;
          right: -15vw;
          top: -10vh;
          background: radial-gradient(circle, rgba(195,154,90,0.09), transparent 68%);
        }

        .ambient-light-three {
          width: 50vw;
          height: 40vw;
          right: 5vw;
          bottom: -20vh;
          background: radial-gradient(circle, rgba(20,90,84,0.28), transparent 70%);
        }

        .hero-grain {
          position: absolute;
          inset: 0;
          z-index: 30;
          pointer-events: none;
          opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.8'/%3E%3C/svg%3E");
        }

        .background-pattern {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
        }

        .architectural-grid {
          position: absolute;
          inset: -15%;
          opacity: 0.55;
        }

        .grid-circle {
          position: absolute;
          border: 1px solid rgba(226,196,143,0.1);
          border-radius: 50%;
        }

        .grid-circle-one {
          width: 75vw;
          height: 75vw;
          left: -34vw;
          top: -5vh;
        }

        .grid-circle-two {
          width: 52vw;
          height: 52vw;
          right: -17vw;
          bottom: -15vh;
        }

        .grid-line {
          position: absolute;
          background: linear-gradient(90deg, transparent, rgba(226,196,143,0.08), transparent);
        }

        .grid-horizontal-one {
          width: 100%;
          height: 1px;
          top: 32%;
        }

        .grid-horizontal-two {
          width: 100%;
          height: 1px;
          top: 68%;
        }

        .grid-vertical-one {
          width: 1px;
          height: 100%;
          left: 32%;
        }

        .grid-vertical-two {
          width: 1px;
          height: 100%;
          left: 68%;
        }

        .grid-cross {
          position: absolute;
          width: 110px;
          height: 110px;
          border: 1px solid rgba(226,196,143,0.14);
          transform: rotate(45deg);
        }

        .cross-one {
          left: 22%;
          top: 19%;
        }

        .cross-two {
          right: 18%;
          bottom: 18%;
        }

        .editorial-brand {
          position: absolute;
          z-index: 2;
          left: -1.5vw;
          bottom: -3vw;
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(12rem, 27vw, 31rem);
          line-height: 0.7;
          letter-spacing: -0.06em;
          color: rgba(226,196,143,0.035);
          pointer-events: none;
          user-select: none;
        }

        .editorial-number {
          position: absolute;
          right: 3vw;
          top: 6vh;
          color: rgba(226,196,143,0.55);
          font-size: 0.62rem;
          letter-spacing: 0.25em;
        }

        .editorial-year {
          position: absolute;
          right: 3vw;
          top: 50%;
          transform: translateY(-50%) rotate(90deg);
          color: rgba(226,196,143,0.35);
          font-size: 0.58rem;
          letter-spacing: 0.35em;
        }

        .gold-ornament {
          position: absolute;
          width: 120px;
          height: 120px;
          color: var(--gold-light);
          opacity: 0.5;
          z-index: 3;
          pointer-events: none;
        }

        .ornament-left {
          left: 8%;
          top: 18%;
        }

        .ornament-right {
          right: 9%;
          bottom: 14%;
          transform: rotate(35deg);
          opacity: 0.25;
        }

        .gold-particle {
          position: absolute;
          z-index: 5;
          border-radius: 50%;
          background: var(--gold-light);
          box-shadow: 0 0 12px rgba(226,196,143,0.55);
        }

        .light-reflection {
          position: absolute;
          z-index: 7;
          top: -30%;
          left: -20%;
          width: 12%;
          height: 170%;
          transform: rotate(24deg);
          background: linear-gradient(90deg, transparent, rgba(255,248,225,0.04), rgba(255,248,225,0.22), rgba(255,248,225,0.04), transparent);
          filter: blur(10px);
          mix-blend-mode: screen;
          pointer-events: none;
        }

        .watch-container {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .watch-bracelet {
          position: absolute;
          width: 28%;
          height: 115%;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 0;
          filter: drop-shadow(0 20px 30px rgba(0,0,0,0.45));
        }

        .bracelet-side {
          position: absolute;
          width: 42%;
          height: 100%;
          top: 0;
          background: linear-gradient(90deg, #62584e 0%, #c5b7a7 12%, #ece0ce 25%, #8f8274 45%, #d8cbb9 65%, #62584e 100%);
          border: 1px solid rgba(226,196,143,0.3);
          box-shadow: inset 0 0 12px rgba(255,255,255,0.15), inset 0 0 15px rgba(0,0,0,0.35);
        }

        .bracelet-side-left {
          left: 0;
          border-radius: 12px 3px 3px 12px;
        }

        .bracelet-side-right {
          right: 0;
          border-radius: 3px 12px 12px 3px;
        }

        .bracelet-link {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 68%;
          height: 4.5%;
          border-radius: 3px;
          background: linear-gradient(180deg, #e5d7c5, #7b6f62, #d4c6b5);
          border: 1px solid rgba(255,255,255,0.13);
          box-shadow: 0 2px 6px rgba(0,0,0,0.35);
        }

        .bracelet-link-1 { top: 10%; }
        .bracelet-link-2 { top: 20%; }
        .bracelet-link-3 { top: 30%; }
        .bracelet-link-4 { top: 70%; }
        .bracelet-link-5 { top: 80%; }
        .bracelet-link-6 { top: 90%; }

        .watch-body {
          position: relative;
          width: 72%;
          height: 72%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 5;
          transform-style: preserve-3d;
        }

        .watch-shadow {
          position: absolute;
          width: 90%;
          height: 90%;
          border-radius: 50%;
          background: rgba(0,0,0,0.45);
          filter: blur(25px);
          transform: translateZ(-30px) scale(0.95);
        }

        .watch-case {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 25%, #f0e3d2 0%, #bcae9e 12%, #74695e 28%, #d0c2b1 42%, #655a50 60%, #312b26 85%, #171512 100%);
          box-shadow: 0 35px 70px rgba(0,0,0,0.7), 0 0 80px rgba(195,154,90,0.12), inset 0 3px 3px rgba(255,255,255,0.3), inset 0 -8px 12px rgba(0,0,0,0.6);
          border: 1px solid rgba(245,225,190,0.35);
          transform-style: preserve-3d;
        }

        .watch-bezel {
          position: absolute;
          inset: -3%;
          border-radius: 50%;
          background: conic-gradient(from 15deg, #5f554b, #e9ddca, #8b7d6d, #f2e4d0, #665b51, #d6c6b3, #514940, #e9ddca, #5f554b);
          box-shadow: inset 0 0 20px rgba(0,0,0,0.65), 0 0 20px rgba(226,196,143,0.15);
        }

        .bezel-highlight {
          position: absolute;
          inset: 3%;
          border-radius: 50%;
          border: 1px solid rgba(255,248,230,0.35);
        }

        .bezel-shadow {
          position: absolute;
          inset: 1%;
          border-radius: 50%;
          box-shadow: inset 0 5px 8px rgba(255,255,255,0.18), inset 0 -7px 10px rgba(0,0,0,0.45);
        }

        .bezel-stones {
          position: absolute;
          inset: 0;
          border-radius: 50%;
        }

        .bezel-stone {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 3px;
          height: 7px;
          margin-left: -1.5px;
          border-radius: 50%;
          background: linear-gradient(180deg, #fff9eb, #dfc99d, #8d7349);
          box-shadow: 0 0 5px rgba(255,244,208,0.5);
        }

        .watch-dial {
          position: absolute;
          inset: 7%;
          border-radius: 50%;
          overflow: hidden;
          background: radial-gradient(circle at 35% 28%, #315450 0%, #183b39 20%, #0c2929 45%, #06191b 75%, #020d10 100%);
          border: 1px solid rgba(226,196,143,0.28);
          box-shadow: inset 0 15px 35px rgba(0,0,0,0.75), inset 0 -10px 25px rgba(0,0,0,0.5);
        }

        .dial-inner-shadow {
          position: absolute;
          inset: 4%;
          border-radius: 50%;
          border: 1px solid rgba(226,196,143,0.08);
          box-shadow: inset 0 0 20px rgba(0,0,0,0.6);
        }

        .dial-glow {
          position: absolute;
          width: 65%;
          height: 65%;
          left: 5%;
          top: 0;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(117,180,166,0.12), transparent 65%);
          filter: blur(12px);
        }

        .minute-track {
          position: absolute;
          inset: 5%;
          border-radius: 50%;
        }

        .minute-marker {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 1px;
          height: 3px;
          transform-origin: 50% 50%;
          background: rgba(226,196,143,0.45);
          margin-left: -0.5px;
          margin-top: -48%;
        }

        .minute-marker.major {
          width: 2px;
          height: 5px;
          background: rgba(226,196,143,0.8);
        }

        .watch-markers {
          position: absolute;
          inset: 8%;
          border-radius: 50%;
        }

        .watch-marker {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          transform-origin: center;
        }

        .watch-marker span {
          position: absolute;
          top: 3%;
          left: 50%;
          transform: translateX(-50%);
          width: 3px;
          height: 7px;
          border-radius: 2px;
          background: linear-gradient(180deg, #fff6dd, #d8bc86);
          box-shadow: 0 0 6px rgba(226,196,143,0.5);
        }

        .major-marker span {
          width: 5px;
          height: 11px;
          background: linear-gradient(180deg, #fff9e9, #e2c48f, #9d7a43);
        }

        .watch-brand {
          position: absolute;
          top: 23%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(10px, 1.1vw, 17px);
          letter-spacing: 0.35em;
          color: rgba(239,216,173,0.8);
          white-space: nowrap;
        }

        .watch-brand-sub {
          position: absolute;
          top: 29%;
          left: 50%;
          transform: translateX(-50%);
          font-size: 5px;
          letter-spacing: 0.35em;
          color: rgba(226,196,143,0.45);
        }

        .date-window {
          position: absolute;
          top: 37%;
          left: 50%;
          transform: translateX(-50%);
          min-width: 27px;
          padding: 3px 5px;
          border-radius: 2px;
          background: linear-gradient(180deg, #f2e9dc, #bcb0a0);
          border: 1px solid rgba(255,255,255,0.35);
          box-shadow: inset 0 1px 2px rgba(255,255,255,0.7), 0 2px 5px rgba(0,0,0,0.45);
          text-align: center;
        }

        .date-window span {
          font-size: 8px;
          color: #1c2422;
          font-weight: 600;
          letter-spacing: 0.05em;
        }

        .automatic-label {
          position: absolute;
          bottom: 22%;
          left: 50%;
          transform: translateX(-50%);
          font-size: 5px;
          letter-spacing: 0.3em;
          color: rgba(226,196,143,0.4);
        }

        .dial-jewel {
          position: absolute;
          left: 50%;
          bottom: 16%;
          transform: translateX(-50%);
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .jewel-outer {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid rgba(226,196,143,0.35);
        }

        .jewel-inner {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 25%, #fff6d9, #e2c48f 35%, #8c6939 80%);
          box-shadow: 0 0 10px rgba(226,196,143,0.25);
        }

        .jewel-highlight {
          width: 3px;
          height: 3px;
          margin: 2px;
          border-radius: 50%;
          background: rgba(255,255,255,0.75);
        }

        .real-watch-hand {
          position: absolute;
          left: 50%;
          top: 50%;
          transform-origin: 50% 100%;
          z-index: 20;
          pointer-events: none;
        }

        .hour-hand {
          width: 6px;
          height: 27%;
          margin-left: -3px;
          margin-top: -27%;
        }

        .hour-hand-shape {
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translateX(-50%);
          width: 6px;
          height: 72%;
          clip-path: polygon(50% 0%, 100% 28%, 75% 100%, 25% 100%, 0% 28%);
          background: linear-gradient(90deg, #846a42, #f0d9a8, #fff2ca, #9a7948);
          filter: drop-shadow(0 0 3px rgba(226,196,143,0.35));
        }

        .minute-hand {
          width: 4px;
          height: 36%;
          margin-left: -2px;
          margin-top: -36%;
        }

        .minute-hand-shape {
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translateX(-50%);
          width: 4px;
          height: 78%;
          clip-path: polygon(50% 0%, 100% 22%, 70% 100%, 30% 100%, 0% 22%);
          background: linear-gradient(90deg, #765c35, #f4dda9, #fff5d8, #947143);
          box-shadow: 0 0 6px rgba(226,196,143,0.25);
        }

        .second-hand {
          width: 1px;
          height: 42%;
          margin-left: -0.5px;
          margin-top: -42%;
          z-index: 22;
        }

        .second-hand-shape {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 1px;
          height: 90%;
          background: linear-gradient(180deg, #f7dfac, #b8894d);
          box-shadow: 0 0 5px rgba(226,196,143,0.45);
        }

        .second-counterweight {
          position: absolute;
          left: -2px;
          bottom: -9%;
          width: 5px;
          height: 12px;
          border-radius: 0 0 5px 5px;
          background: linear-gradient(90deg, #87683d, #e2c48f, #89683d);
        }

        .watch-center {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 17px;
          height: 17px;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .center-outer-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid rgba(255,240,195,0.55);
        }

        .center-gem {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 25%, #fff7d8, #e2c48f 45%, #76542d 100%);
          box-shadow: 0 0 8px rgba(226,196,143,0.45);
        }

        .center-gem div {
          width: 2px;
          height: 2px;
          margin: 1.5px;
          border-radius: 50%;
          background: white;
          opacity: 0.8;
        }

        .small-subdial {
          position: absolute;
          width: 17%;
          height: 17%;
          right: 16%;
          bottom: 17%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(30,62,59,0.9), rgba(5,25,27,1));
          border: 1px solid rgba(226,196,143,0.2);
          box-shadow: inset 0 4px 12px rgba(0,0,0,0.65);
        }

        .subdial-ring {
          position: absolute;
          inset: 10%;
          border-radius: 50%;
          border: 1px solid rgba(226,196,143,0.1);
        }

        .subdial-marker {
          position: absolute;
          left: 50%;
          width: 1px;
          height: 4px;
          background: rgba(226,196,143,0.5);
        }

        .subdial-marker-top { top: 8%; }
        .subdial-marker-bottom { bottom: 8%; }

        .subdial-hand {
          position: absolute;
          left: 50%;
          bottom: 50%;
          width: 1px;
          height: 32%;
          transform-origin: bottom center;
          background: var(--gold-light);
        }

        .subdial-center {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 12%;
          height: 12%;
          border-radius: 50%;
          background: var(--gold-light);
        }

        .watch-crystal {
          position: absolute;
          inset: -1%;
          border-radius: 50%;
          overflow: hidden;
          pointer-events: none;
          z-index: 40;
        }

        .crystal-light-sweep {
          position: absolute;
          top: -30%;
          left: -50%;
          width: 25%;
          height: 170%;
          transform: rotate(30deg);
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), rgba(255,255,255,0.3), rgba(255,255,255,0.04), transparent);
          filter: blur(5px);
          mix-blend-mode: screen;
        }

        .crystal-reflection-one {
          position: absolute;
          width: 55%;
          height: 20%;
          left: 4%;
          top: 8%;
          transform: rotate(-25deg);
          border-radius: 50%;
          background: rgba(255,255,255,0.045);
          filter: blur(5px);
        }

        .crystal-reflection-two {
          position: absolute;
          width: 30%;
          height: 50%;
          right: -10%;
          bottom: 5%;
          transform: rotate(25deg);
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
          filter: blur(5px);
        }

        .watch-crown {
          position: absolute;
          right: -4%;
          top: 50%;
          transform: translateY(-50%);
          z-index: 8;
          display: flex;
          align-items: center;
          flex-direction: column;
        }

        .crown-top {
          width: 8px;
          height: 7px;
          border-radius: 3px 3px 0 0;
          background: linear-gradient(90deg, #6f5d48, #e2c48f, #705a3d);
        }

        .crown-body {
          width: 8px;
          height: 17px;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;
          padding: 1px 0;
          border-radius: 2px;
          background: linear-gradient(90deg, #675641, #e2c48f, #8b6c42, #5c4b37);
          box-shadow: inset 0 0 4px rgba(255,255,255,0.25);
        }

        .crown-body span {
          width: 100%;
          height: 1px;
          background: rgba(45,35,25,0.55);
        }

        .crown-bottom {
          width: 7px;
          height: 5px;
          border-radius: 0 0 3px 3px;
          background: linear-gradient(90deg, #6f5d48, #e2c48f, #705a3d);
        }

        .watch-time-label {
          position: absolute;
          bottom: 4%;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 6px;
          color: rgba(226,196,143,0.45);
          font-size: 6px;
          letter-spacing: 0.2em;
          white-space: nowrap;
        }

        .live-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #d9b777;
          box-shadow: 0 0 8px rgba(226,196,143,0.8);
        }

        .watch-digital-time {
          position: absolute;
          bottom: 8%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Manrope', sans-serif;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.12em;
          color: rgba(244,239,229,0.7);
          white-space: nowrap;
          text-shadow: 0 0 12px rgba(226,196,143,0.2);
        }

        .watch-date-label {
          position: absolute;
          bottom: 12%;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(226,196,143,0.3);
          font-size: 5px;
          letter-spacing: 0.2em;
          white-space: nowrap;
        }

        .jewellery-stage {
          position: absolute;
          z-index: 8;
          left: 39%;
          top: 50%;
          width: min(39vw, 500px);
          height: min(39vw, 500px);
          margin-left: calc(min(39vw, 500px) / -2);
          margin-top: calc(min(39vw, 500px) / -2);
          transform-style: preserve-3d;
        }

        .jewellery-parallax {
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
        }

        .luxury-content {
          position: relative;
          z-index: 15;
          width: min(38rem, 42vw);
          height: 100%;
          margin-left: auto;
          margin-right: 7vw;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          text-align: left;
        }

        .content-label {
          color: var(--gold-light);
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.32em;
          margin-bottom: 1.4rem;
        }

        .luxury-title {
          margin: 0;
          font-family: 'Cormorant Garamond', serif;
          font-weight: 500;
          font-size: clamp(4.5rem, 8vw, 8.5rem);
          line-height: 0.78;
          letter-spacing: -0.045em;
          color: var(--ivory);
        }

        .luxury-title span { display: block; }
        .luxury-title span:nth-child(2) {
          font-style: italic;
          color: var(--gold-light);
          margin-left: 0.65em;
        }
        .luxury-title span:nth-child(3) { margin-left: 0.15em; }

        .title-line {
          width: 95px;
          height: 1px;
          margin-top: 2rem;
          margin-bottom: 1.4rem;
          transform-origin: left;
          background: linear-gradient(90deg, var(--gold-light), transparent);
        }

        .luxury-description {
          max-width: 27rem;
          margin: 0;
          color: var(--ivory-dim);
          font-size: clamp(0.9rem, 1.2vw, 1rem);
          line-height: 1.85;
          font-weight: 300;
        }

        .luxury-button {
          margin-top: 2rem;
          padding: 0.45rem 0.45rem 0.45rem 1.3rem;
          border: 1px solid rgba(226,196,143,0.4);
          border-radius: 999px;
          background: rgba(255,255,255,0.025);
          backdrop-filter: blur(16px);
          color: var(--ivory);
          display: flex;
          align-items: center;
          gap: 1.4rem;
          font-family: 'Manrope', sans-serif;
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          cursor: pointer;
          transition: all 0.4s ease;
        }

        .luxury-button:hover {
          border-color: var(--gold-light);
          background: rgba(226,196,143,0.08);
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.2);
        }

        .button-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal-black);
          background: var(--gold-light);
          font-size: 1rem;
          transition: transform 0.4s ease;
        }

        .luxury-button:hover .button-circle {
          transform: rotate(45deg);
        }

        .hero-bottom-left {
          position: absolute;
          z-index: 15;
          left: 3vw;
          bottom: 3rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: rgba(226,196,143,0.55);
          font-size: 0.55rem;
          letter-spacing: 0.25em;
        }

        .bottom-divider {
          width: 35px;
          height: 1px;
          background: rgba(226,196,143,0.3);
        }

        .scroll-indicator {
          position: absolute;
          z-index: 15;
          bottom: 2.8rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.8rem;
        }

        .scroll-indicator > span {
          color: rgba(226,196,143,0.6);
          font-size: 0.55rem;
          letter-spacing: 0.3em;
        }

        .scroll-line {
          width: 1px;
          height: 45px;
          overflow: hidden;
          background: rgba(226,196,143,0.18);
        }

        .scroll-line div {
          width: 1px;
          height: 35px;
          background: var(--gold-light);
        }

        @media (max-width: 1000px) {
          .jewellery-stage {
            left: 36%;
            width: min(44vw, 420px);
            height: min(44vw, 420px);
            margin-left: calc(min(44vw, 420px) / -2);
            margin-top: calc(min(44vw, 420px) / -2);
          }
          .luxury-content {
            width: 48vw;
            margin-right: 4vw;
          }
          .luxury-title {
            font-size: clamp(4rem, 8vw, 6.5rem);
          }
          .ornament-right { display: none; }
        }

        @media (max-width: 760px) {
          .luxury-hero { height: 220vh; }
          .luxury-hero-stage { min-height: 100svh; }
          .editorial-brand {
            font-size: 45vw;
            bottom: 28%;
          }
          .editorial-year { display: none; }
          .editorial-number { right: 6vw; }
          .ornament-left {
            width: 80px;
            height: 80px;
            left: 5%;
            top: 12%;
          }
          .jewellery-stage {
            left: 50%;
            top: 33%;
            width: min(70vw, 330px);
            height: min(70vw, 330px);
            margin-left: calc(min(70vw, 330px) / -2);
            margin-top: calc(min(70vw, 330px) / -2);
          }
          .luxury-content {
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0 8vw 8vh;
            justify-content: flex-end;
            align-items: center;
            text-align: center;
          }
          .content-label {
            font-size: 0.55rem;
            margin-bottom: 1rem;
          }
          .luxury-title {
            font-size: clamp(4rem, 17vw, 6rem);
            line-height: 0.8;
          }
          .luxury-title span:nth-child(2),
          .luxury-title span:nth-child(3) { margin-left: 0; }
          .title-line {
            margin-left: auto;
            margin-right: auto;
          }
          .luxury-description {
            max-width: 22rem;
            font-size: 0.85rem;
          }
          .hero-bottom-left { display: none; }
          .scroll-indicator { bottom: 1.5rem; }
          .background-pattern { opacity: 0.5 !important; }
          .grid-circle-one {
            width: 130vw;
            height: 130vw;
            left: -50vw;
          }
          .watch-case {
            width: 94%;
            height: 94%;
          }
          .watch-bracelet { width: 27%; }
          .watch-brand { font-size: 8px; }
          .watch-brand-sub { font-size: 4px; }
          .date-window span { font-size: 6px; }
          .watch-time-label { font-size: 4.5px; }
          .watch-digital-time { font-size: 7px; }
          .watch-date-label { font-size: 4px; }
        }

        @media (max-width: 430px) {
          .luxury-hero { height: 210vh; }
          .jewellery-stage {
            top: 31%;
            width: 76vw;
            height: 76vw;
            margin-left: -38vw;
            margin-top: -38vw;
          }
          .luxury-title { font-size: 3.8rem; }
          .luxury-description {
            font-size: 0.82rem;
            line-height: 1.7;
          }
          .luxury-button { margin-top: 1.4rem; }
          .button-circle {
            width: 36px;
            height: 36px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .light-reflection,
          .gold-particle {
            animation: none !important;
          }
          .jewellery-parallax {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
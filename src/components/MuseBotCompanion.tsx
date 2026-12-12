import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Locomotion = 'idle' | 'walk' | 'run';

const BUSE_LINES = [
  '3D Buse exploring!',
  'Carbon + Argon online!',
  'ChatGPT Astra wired!',
  'Scroll to make me sprint!',
  '1,037 GitHub commits!',
];

/* 3D Buse Cursor Explorer — uses the user's floating 3D orb bot PNG with living GIF-like animation, cursor tracking & scroll sprint */
export function MuseBotCompanion() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [locomotion, setLocomotion] = useState<Locomotion>('idle');
  const [facingLeft, setFacingLeft] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(false), 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!active) return;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    let targetX = Math.min(window.innerWidth - 115, window.innerWidth * 0.85);
    let targetY = Math.min(window.innerHeight - 130, window.innerHeight * 0.78);
    let curX = targetX;
    let curY = targetY;
    let lastScrollY = window.scrollY;
    let scrollBoostUntil = 0;
    let lastMoveTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarse) return;
      targetX = Math.max(24, Math.min(window.innerWidth - 105, e.clientX + 52));
      targetY = Math.max(82, Math.min(window.innerHeight - 120, e.clientY + 24));
      lastMoveTime = performance.now();
    };

    const onScroll = () => {
      const now = performance.now();
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (Math.abs(dy) > 2) {
        scrollBoostUntil = now + 450;
        lastMoveTime = now;
        if (isCoarse) {
          const progress =
            window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          targetX = 32 + ((Math.sin(progress * Math.PI * 5) + 1) * 0.5) * (window.innerWidth - 120);
          targetY = window.innerHeight - 125;
        }
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    const tick = (now: number) => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      const dist = Math.hypot(dx, dy);

      const ease = now < scrollBoostUntil ? 0.14 : 0.09;
      curX += dx * ease;
      curY += dy * ease;

      if (Math.abs(dx) > 4) {
        setFacingLeft(dx < 0);
      }

      const isScrolling = now < scrollBoostUntil;
      if (isScrolling || dist > 52) {
        setLocomotion('run');
      } else if (dist > 6 || now - lastMoveTime < 220) {
        setLocomotion('walk');
      } else {
        setLocomotion('idle');
      }

      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [active]);

  const handleBotClick = () => {
    setSpinCount((c) => c + 1);
    setLineIdx((i) => (i + 1) % BUSE_LINES.length);
    setShowBubble(true);
  };

  const bobDuration = locomotion === 'run' ? 0.34 : locomotion === 'walk' ? 0.65 : 2.1;
  const leanDeg =
    locomotion === 'run' ? (facingLeft ? -16 : 16) : locomotion === 'walk' ? (facingLeft ? -7 : 7) : 0;

  return (
    <>
      {active && (
        <div
          ref={wrapRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 82,
            pointerEvents: 'none',
            willChange: 'transform',
            perspective: '900px',
          }}
        >
          {/* Floating speech callout */}
          <AnimatePresence>
            {(showBubble || locomotion === 'run') && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: 'absolute',
                  bottom: '92px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  whiteSpace: 'nowrap',
                  padding: '0.32rem 0.62rem',
                  borderRadius: '999px',
                  background: '#111111',
                  color: '#D9FF3F',
                  border: '1px solid rgba(217,255,63,0.45)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '9.5px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                {locomotion === 'run' ? 'EXPLORING // 3D BUSE' : BUSE_LINES[lineIdx]}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cyan/Violet energy trail when moving quickly or scrolling */}
          {locomotion === 'run' && (
            <div
              style={{
                position: 'absolute',
                bottom: '22px',
                left: facingLeft ? '74px' : '-14px',
                display: 'flex',
                gap: '5px',
              }}
            >
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  animate={{ opacity: [0.9, 0], scale: [0.6, 1.5], x: facingLeft ? 18 : -18 }}
                  transition={{ repeat: Infinity, duration: 0.36, delay: d * 0.08 }}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '999px',
                    background: d === 0 ? '#38BDF8' : d === 1 ? '#C084FC' : '#D9FF3F',
                  }}
                />
              ))}
            </div>
          )}

          {/* Soft glowing aura behind 3D Buse */}
          <motion.div
            animate={{
              scale: locomotion === 'run' ? [1, 1.24, 1] : [0.95, 1.12, 0.95],
              opacity: locomotion === 'run' ? 0.65 : 0.42,
            }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              inset: '4px',
              borderRadius: '999px',
              background:
                'radial-gradient(circle, rgba(56,189,248,0.55) 0%, rgba(192,132,252,0.3) 55%, transparent 75%)',
              filter: 'blur(8px)',
              pointerEvents: 'none',
            }}
          />

          {/* Interactive 3D Buse Floating Orb Button */}
          <motion.button
            type="button"
            onClick={handleBotClick}
            aria-label="Interact with 3D Buse cursor explorer"
            animate={{
              rotate: leanDeg + spinCount * 360,
              y: locomotion === 'run' ? [0, -10, 0] : locomotion === 'walk' ? [0, -6, 0] : [0, -8, 0],
              rotateY: facingLeft ? 18 : -10,
            }}
            transition={{
              rotate: { type: 'spring', stiffness: 210, damping: 16 },
              rotateY: { duration: 0.25 },
              y: { repeat: Infinity, duration: bobDuration, ease: 'easeInOut' },
            }}
            style={{
              position: 'relative',
              pointerEvents: 'auto',
              width: '80px',
              height: '80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transformStyle: 'preserve-3d',
            }}
          >
            <img
              src="/images/bots/bot-muse.png"
              alt="3D Buse Cursor Explorer"
              draggable={false}
              style={{
                width: '74px',
                height: '74px',
                objectFit: 'contain',
                transform: facingLeft ? 'scaleX(-1)' : 'scaleX(1)',
                transition: 'transform 0.2s ease',
                filter: 'drop-shadow(0 12px 18px rgba(17, 24, 48, 0.34))',
              }}
            />
          </motion.button>

          {/* Dynamic hover floor shadow pulsing beneath 3D Buse */}
          <motion.div
            animate={{
              scaleX: locomotion === 'run' ? [0.68, 0.95, 0.68] : [0.95, 0.72, 0.95],
              opacity: [0.38, 0.2, 0.38],
            }}
            transition={{ repeat: Infinity, duration: bobDuration, ease: 'easeInOut' }}
            style={{
              width: '46px',
              height: '9px',
              margin: '2px auto 0',
              borderRadius: '999px',
              background: 'rgba(17, 17, 28, 0.38)',
              filter: 'blur(3px)',
            }}
          />
        </div>
      )}

      {/* Subtle corner toggle */}
      <button
        type="button"
        onClick={() => setActive((a) => !a)}
        className="mono-tag muse-toggle-pill"
        style={{
          position: 'fixed',
          bottom: '1rem',
          left: '1rem',
          zIndex: 85,
          padding: '0.42rem 0.78rem',
          borderRadius: '999px',
          background: active ? '#111111' : 'rgba(255,255,255,0.88)',
          color: active ? '#D9FF3F' : '#111111',
          border: '1px solid rgba(18,17,19,0.2)',
          backdropFilter: 'blur(8px)',
          fontSize: '9.5px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.16)',
        }}
      >
        ● 3D BUSE: {active ? locomotion.toUpperCase() : 'PARKED'}
      </button>
      <style>{`
        @media (max-width: 560px) {
          .muse-toggle-pill {
            bottom: 0.75rem !important;
            left: 0.75rem !important;
            padding: 0.34rem 0.62rem !important;
            font-size: 8.5px !important;
          }
        }
      `}</style>
    </>
  );
}

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RotateCw, Cpu, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function HangingIdCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  // Draggable pendulum displacement
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 220, damping: 14, mass: 0.9 });
  const springY = useSpring(dragY, { stiffness: 220, damping: 14, mass: 0.9 });

  // Swing angle derived from horizontal displacement
  const swingRotate = useTransform(springX, [-160, 0, 160], [16, -2.5, -16]);

  // 3D pointer tilt
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - ny) * 18);
    tiltY.set((nx - 0.5) * 20);
    el.style.setProperty('--hx', `${nx * 100}%`);
    el.style.setProperty('--hy', `${ny * 100}%`);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        perspective: '1200px',
        userSelect: 'none',
      }}
    >
      {/* Top Anchor Grommet + Woven Lanyard Strap */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: '44px',
            height: '62px',
            background:
              'repeating-linear-gradient(180deg, #111111 0px, #111111 24px, #2D45FF 24px, #2D45FF 27px)',
            borderLeft: '2px solid #D9FF3F',
            borderRight: '2px solid #D9FF3F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
          }}
        >
          <span
            className="mono-tag"
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              color: '#FFFFFF',
              fontSize: '8.5px',
              letterSpacing: '0.24em',
            }}
          >
            AI DEVELOPER
          </span>
        </div>

        {/* Metal Clasp */}
        <div
          style={{
            width: '26px',
            height: '18px',
            borderRadius: '4px',
            background: 'linear-gradient(135deg, #e2e4e8, #787d87)',
            border: '1px solid #3c4048',
            marginTop: '-2px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
          }}
        />
      </div>

      {/* Swinging Draggable Physics Badge */}
      <motion.div
        ref={cardRef}
        drag
        dragConstraints={{ left: -90, right: 90, top: -20, bottom: 45 }}
        dragElastic={0.45}
        onDragEnd={() => {
          dragX.set(0);
          dragY.set(0);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ rotate: -6, y: -12 }}
        animate={{ rotate: [3, -2.5, 3], y: 0 }}
        transition={{
          rotate: { repeat: Infinity, duration: 5.5, ease: 'easeInOut' },
          y: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
        }}
        style={{
          x: springX,
          y: springY,
          rotate: swingRotate,
          rotateX: smoothTiltX,
          rotateY: smoothTiltY,
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
          cursor: 'grab',
          marginTop: '-4px',
          width: 'min(20.5rem, 84vw)',
        }}
        whileTap={{ cursor: 'grabbing', scale: 0.985 }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          style={{
            position: 'relative',
            width: '100%',
            height: '26.5rem',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* FRONT OF ID BADGE */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              pointerEvents: flipped ? 'none' : 'auto',
              borderRadius: '1.35rem',
              background: 'linear-gradient(160deg, #16161b 0%, #0d0d11 100%)',
              color: '#FFFFFF',
              padding: '1.15rem',
              border: '1.5px solid rgba(255,255,255,0.16)',
              boxShadow:
                '0 32px 64px -18px rgba(17, 17, 25, 0.52), 0 0 0 1px rgba(217,255,63,0.18)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div className="holo-sheen" />

            {/* Top slot punch & status */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <span
                className="mono-tag"
                style={{
                  fontSize: '9.5px',
                  padding: '0.28rem 0.6rem',
                  borderRadius: '999px',
                  background: '#D9FF3F',
                  color: '#111111',
                  fontWeight: 600,
                }}
              >
                ● {PROFILE.badgeTitle}
              </span>
              <div
                style={{
                  width: '36px',
                  height: '7px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.22)',
                }}
              />
              <span className="mono-tag" style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.6)' }}>
                {PROFILE.badgeId}
              </span>
            </div>

            {/* Vishal Portrait inside ID Card */}
            <div
              style={{
                position: 'relative',
                height: '13.5rem',
                borderRadius: '0.95rem',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.14)',
                background: '#FFFFFF',
              }}
            >
              <img
                src="/images/vishal-id-studio.jpg"
                alt="Vishal Madargaon AI Developer ID"
                draggable={false}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 18%',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(13,13,17,0.85) 0%, transparent 55%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '0.75rem',
                  right: '0.75rem',
                  bottom: '0.65rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-tag" style={{ fontSize: '9.5px', color: '#D9FF3F' }}>
                  CO-FOUNDER @ GENZ4U · 239+ DAU
                </span>
                <Cpu size={14} color="#D9FF3F" />
              </div>
            </div>

            {/* Name & Role */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.32rem',
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                }}
              >
                {PROFILE.name}
              </div>
              <div
                className="mono-tag"
                style={{
                  fontSize: '10px',
                  color: 'rgba(255,255,255,0.7)',
                  marginTop: '0.3rem',
                }}
              >
                {PROFILE.badgeSubtitle}
              </div>
            </div>

            {/* Footer Barcode + Flip Trigger */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '0.65rem',
                borderTop: '1px dashed rgba(255,255,255,0.18)',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <div style={{ display: 'flex', gap: '2px', height: '16px', alignItems: 'center' }}>
                {[3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2].map((w, idx) => (
                  <span
                    key={idx}
                    style={{
                      width: `${w}px`,
                      height: '100%',
                      background: idx % 3 === 0 ? '#D9FF3F' : 'rgba(255,255,255,0.7)',
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(true);
                }}
                className="mono-tag"
                style={{
                  fontSize: '9.5px',
                  padding: '0.3rem 0.65rem',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.12)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                FLIP <RotateCw size={10} />
              </button>
            </div>
          </div>

          {/* BACK OF ID BADGE */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              pointerEvents: flipped ? 'auto' : 'none',
              transform: 'rotateY(180deg)',
              borderRadius: '1.35rem',
              background: '#2D45FF',
              color: '#FFFFFF',
              padding: '1.25rem',
              border: '1.5px solid rgba(255,255,255,0.25)',
              boxShadow: '0 32px 64px -18px rgba(45, 69, 255, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono-tag" style={{ color: '#D9FF3F' }}>
                <Sparkles size={11} style={{ display: 'inline', marginRight: '0.35rem' }} />
                CLEARANCE // FULL-STACK AI
              </span>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(false);
                }}
                className="mono-tag"
                style={{
                  fontSize: '9.5px',
                  padding: '0.3rem 0.65rem',
                  borderRadius: '999px',
                  background: '#111111',
                  color: '#D9FF3F',
                }}
              >
                FRONT ↻
              </button>
            </div>

            <div>
              <div className="mono-tag" style={{ opacity: 0.75, marginBottom: '0.5rem' }}>
                CORE STACK
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {[
                  'Co-Founder @ Genz4U',
                  'Carbon Model',
                  'Argon Model',
                  'ChatGPT Astra',
                  'Next.js 16',
                  'React 19',
                  'TypeScript',
                  'Kotlin',
                  'Three.js',
                  'Framer Motion',
                  'n8n Agents',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="mono-tag"
                    style={{
                      fontSize: '9.5px',
                      padding: '0.28rem 0.55rem',
                      borderRadius: '999px',
                      background: 'rgba(17,17,17,0.28)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                padding: '0.9rem',
                borderRadius: '0.85rem',
                background: 'rgba(17,17,17,0.28)',
              }}
            >
              <div className="mono-tag" style={{ color: '#D9FF3F', marginBottom: '0.35rem' }}>
                PRODUCTION IMPACT
              </div>
              <div style={{ fontSize: '0.85rem', lineHeight: 1.45 }}>
                Deployed Carbon, Argon &amp; ChatGPT Astra agent workflows for 239+ DAU, sub-1s
                vision inference, and 1,037+ GitHub contributions.
              </div>
            </div>

            <div className="mono-tag" style={{ fontSize: '9.5px', opacity: 0.85 }}>
              DRAG TO SWING · {PROFILE.email}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <span className="mono-tag" style={{ marginTop: '0.75rem', color: 'rgba(18,17,19,0.55)' }}>
        DRAG TO SWING · CLICK FLIP
      </span>
    </div>
  );
}

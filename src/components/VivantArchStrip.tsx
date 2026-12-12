import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ARCH_CATEGORIES, ArchCardData } from '../data/portfolio';

function Animated3DBot({ cat, idx, isHovered }: { cat: ArchCardData; idx: number; isHovered: boolean }) {
  // Unique living GIF-style continuous animation choreography per 3D bot
  const idleVariants: Record<string, { y: number[]; rotate: number[]; scale: number[] }> = {
    agent: { y: [0, -10, 0], rotate: [-2, 2.5, -2], scale: [1, 1.04, 1] },
    vision: { y: [0, -6, 0], rotate: [0, -1.8, 0], scale: [1.02, 1.07, 1.02] },
    plush: { y: [0, -8, -2, 0], rotate: [-3, 3, -3], scale: [1, 1.03, 1] },
    orange: { y: [0, -7, 0], rotate: [2, -2.5, 2], scale: [1.02, 1.06, 1.02] },
    prism: { y: [0, -9, 0], rotate: [-1.5, 2, -1.5], scale: [1.02, 1.07, 1.02] },
    buse: { y: [0, -13, 0], rotate: [-6, 6, -6], scale: [1, 1.06, 1] },
  };

  const motionCfg = idleVariants[cat.id] || idleVariants.buse;

  if (cat.isCutout) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '800px',
        }}
      >
        {/* Subtle glowing radial aura behind transparent 3D bot */}
        <motion.div
          animate={{
            scale: isHovered ? [1, 1.28, 1.1] : [0.92, 1.08, 0.92],
            opacity: isHovered ? 0.75 : 0.45,
          }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            width: '72%',
            aspectRatio: '1 / 1',
            borderRadius: '999px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.65), transparent 72%)',
            pointerEvents: 'none',
          }}
        />

        <motion.img
          src={cat.image}
          alt={cat.mascotName}
          draggable={false}
          animate={
            isHovered
              ? { y: -12, scale: 1.12, rotateY: 16, rotate: 0 }
              : { y: motionCfg.y, rotate: motionCfg.rotate, scale: motionCfg.scale, rotateY: 0 }
          }
          transition={
            isHovered
              ? { type: 'spring', stiffness: 260, damping: 16 }
              : { repeat: Infinity, duration: 2.4 + idx * 0.25, ease: 'easeInOut' }
          }
          style={{
            position: 'relative',
            zIndex: 2,
            width: '88%',
            height: '86%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 16px 24px rgba(10, 10, 20, 0.36))',
          }}
        />

        {/* Animated floating shadow below cutout bot */}
        <motion.div
          animate={{
            scaleX: isHovered ? 0.72 : [0.95, 0.78, 0.95],
            opacity: isHovered ? 0.25 : [0.4, 0.24, 0.4],
          }}
          transition={{ repeat: Infinity, duration: 2.4 + idx * 0.25, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '4%',
            width: '54%',
            height: '10px',
            borderRadius: '999px',
            background: 'rgba(10, 10, 18, 0.42)',
            filter: 'blur(4px)',
          }}
        />
      </div>
    );
  }

  // Full-scene 3D bots (bot-vision, bot-orange, bot-prism) with living GIF parallax + neon shimmer
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        borderRadius: '999px 999px 0.75rem 0.75rem',
        perspective: '800px',
      }}
    >
      <motion.img
        src={cat.image}
        alt={cat.mascotName}
        draggable={false}
        animate={
          isHovered
            ? { scale: 1.14, y: -6, rotateY: -10 }
            : { y: motionCfg.y, rotate: motionCfg.rotate, scale: motionCfg.scale, rotateY: 0 }
        }
        transition={
          isHovered
            ? { type: 'spring', stiffness: 240, damping: 18 }
            : { repeat: Infinity, duration: 2.7 + idx * 0.25, ease: 'easeInOut' }
        }
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 35%',
        }}
      />

      {/* Animated holographic sweep sheen */}
      <motion.div
        animate={{ x: ['-120%', '160%'] }}
        transition={{ repeat: Infinity, duration: 3.6, delay: idx * 0.5, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '45%',
          background:
            'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

/* Vivant Arch-Framed Color-Blocked Strip with 6 Animated 3D Bots + Skiper101 Custom Tooltip */
export function VivantArchStrip() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="capabilities"
      style={{
        padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 3.5vw, 3.5rem)',
        background: 'var(--bg-cream)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
          marginBottom: '2.25rem',
        }}
      >
        <div>
          <div className="mono-tag" style={{ color: '#E83C84', marginBottom: '0.45rem' }}>
            ● AGENTIC ARCHITECTURE &amp; 3D BOT SQUAD
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)',
              lineHeight: 0.96,
              margin: 0,
            }}
          >
            Six Disciplines in <em style={{ color: '#2D45FF' }}>3D Motion.</em>
          </h2>
        </div>

        <span className="mono-tag" style={{ color: 'var(--ink-muted)' }}>
          HOVER ANY 3D BOT TO INSPECT STACK
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
          gap: 'clamp(0.85rem, 1.5vw, 1.35rem)',
        }}
        className="arch-grid"
      >
        {ARCH_CATEGORIES.map((cat, idx) => {
          const isHovered = hoveredId === cat.id;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredId(cat.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ position: 'relative' }}
            >
              {/* Skiper101 Custom Animated Tooltip */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.94 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      position: 'absolute',
                      top: '-2.65rem',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      zIndex: 20,
                      whiteSpace: 'nowrap',
                      padding: '0.38rem 0.7rem',
                      borderRadius: '0.4rem',
                      background: '#111111',
                      color: '#D9FF3F',
                      border: '1px solid rgba(217,255,63,0.4)',
                      boxShadow: '0 10px 24px rgba(0,0,0,0.22)',
                      pointerEvents: 'none',
                    }}
                  >
                    <span className="mono-tag" style={{ fontSize: '9.5px' }}>
                      {cat.sublabel}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                className="arch-card"
                style={{
                  background: cat.bg,
                  aspectRatio: '3 / 4.2',
                  padding: cat.isCutout ? '0.75rem 0.5rem 0.45rem' : '0.45rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  className="mono-tag"
                  style={{
                    position: 'absolute',
                    top: '0.8rem',
                    zIndex: 6,
                    fontSize: '8.5px',
                    padding: '0.22rem 0.55rem',
                    borderRadius: '999px',
                    background: 'rgba(17,17,17,0.58)',
                    color: '#FFFFFF',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  {cat.mascotName}
                </span>

                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Animated3DBot cat={cat} idx={idx} isHovered={isHovered} />
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  marginTop: '0.7rem',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '999px',
                    background: cat.dotColor,
                    border: '1px solid rgba(18,17,19,0.2)',
                    flexShrink: 0,
                  }}
                />
                <span className="mono-tag" style={{ fontSize: '10px', fontWeight: 500 }}>
                  {cat.label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .arch-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 580px) {
          .arch-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}

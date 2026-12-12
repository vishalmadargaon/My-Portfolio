import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, X, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS, ProjectCardData } from '../data/portfolio';
import { prefetchReel, useResolvedReelSrc } from '../utils/reelCache';

/* Vivant Concave 3D Carousel ("Built to Be Remembered") + Skiper49 Inverted Perspective Carousel */
export function ConcaveProjectCarousel() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<ProjectCardData | null>(null);
  const [modalShowReel, setModalShowReel] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const { src: selectedReelSrc } = useResolvedReelSrc(selected?.reelUrl);

  const prev = () => setActive((i) => (i - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length);
  const next = () => setActive((i) => (i + 1) % FEATURED_PROJECTS.length);

  // 3 wide landscape-proportioned cards so 100% of every 16:9 / 4:3 thumbnail fits cleanly
  const offsets = [-1, 0, 1];

  return (
    <section
      id="work"
      style={{
        position: 'relative',
        background: 'var(--bg-butter)',
        padding: 'clamp(4rem, 8vw, 6.5rem) 0 clamp(4.5rem, 8vw, 7rem)',
        overflow: 'hidden',
        borderTop: '1px solid rgba(18,17,19,0.08)',
      }}
    >
      {/* Acid-lime circular DRAG cursor */}
      {cursorVisible && (
        <div
          className="drag-cursor"
          style={{ left: cursorPos.x, top: cursorPos.y }}
          aria-hidden="true"
        >
          DRAG
        </div>
      )}

      {/* Header matching Vivant's "Cut to Be Remembered" */}
      <div
        style={{
          padding: '0 clamp(1.25rem, 3.5vw, 3.5rem)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.5rem',
          marginBottom: '2.5rem',
          position: 'relative',
          zIndex: 5,
        }}
      >
        <div>
          <div className="mono-tag" style={{ color: '#E83C84', marginBottom: '0.5rem' }}>
            ● THE VISHAL SIGNATURES
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(2.8rem, 6vw, 5.2rem)',
              lineHeight: 0.94,
              margin: 0,
            }}
          >
            Built to Be{' '}
            <em style={{ color: '#D92B7A', fontStyle: 'italic' }}>Remembered</em>
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href="#expand"
            className="mono-tag"
            style={{ color: 'var(--ink)', borderBottom: '1px solid rgba(18,17,19,0.28)' }}
          >
            EXPLORE THE WORK →
          </a>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            style={{
              width: '2.65rem',
              height: '2.65rem',
              borderRadius: '999px',
              border: '1px solid rgba(18,17,19,0.2)',
              background: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            style={{
              width: '2.65rem',
              height: '2.65rem',
              borderRadius: '999px',
              border: '1px solid rgba(18,17,19,0.2)',
              background: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Giant Outline Watermark Background */}
      <div
        aria-hidden="true"
        className="watermark-outline"
        style={{
          position: 'absolute',
          bottom: '1.25rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1,
        }}
      >
        SIGNATURES · SELECTED
      </div>

      {/* Concave 3D Card Stage */}
      <div
        onMouseEnter={() => setCursorVisible(true)}
        onMouseLeave={() => setCursorVisible(false)}
        onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
        onPointerDown={(e) => setDragStartX(e.clientX)}
        onPointerUp={(e) => {
          if (dragStartX === null) return;
          const dx = e.clientX - dragStartX;
          if (dx < -38) next();
          else if (dx > 38) prev();
          setDragStartX(null);
        }}
        style={{
          position: 'relative',
          zIndex: 4,
          perspective: '1400px',
          padding: '1rem clamp(1rem, 3.5vw, 3rem)',
          cursor: cursorVisible ? 'none' : 'grab',
        }}
      >
        <div
          className="concave-track"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.88fr 1.24fr 0.88fr',
            gap: 'clamp(1rem, 2vw, 1.75rem)',
            alignItems: 'center',
            transformStyle: 'preserve-3d',
          }}
        >
          {offsets.map((offset) => {
            const idx = (active + offset + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
            const proj = FEATURED_PROJECTS[idx];
            const isCenter = offset === 0;
            const rotateY = offset * -11;
            const translateZ = Math.abs(offset) * 18;

            return (
              <motion.article
                key={`${proj.id}-${offset}`}
                onClick={() => {
                  if (isCenter) {
                    prefetchReel(proj.reelUrl);
                    setModalShowReel(false);
                    setSelected(proj);
                  } else {
                    setActive(idx);
                  }
                }}
                animate={{
                  rotateY,
                  z: translateZ,
                  scale: isCenter ? 1 : 0.94,
                  opacity: isCenter ? 1 : 0.88,
                }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={offset === 0 ? 'concave-center' : 'concave-side'}
                style={{
                  borderRadius: '1rem',
                  background: proj.cardBg,
                  color: '#FFFFFF',
                  overflow: 'hidden',
                  boxShadow: '0 24px 44px -18px rgba(18, 17, 19, 0.45)',
                  border: isCenter ? `2px solid ${proj.accentColor}` : '1px solid rgba(255,255,255,0.14)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Dedicated Top Header Bar (so badge NEVER overlaps thumbnail) */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.7rem 0.95rem',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <span
                    className="mono-tag"
                    style={{
                      fontSize: '9.5px',
                      padding: '0.24rem 0.55rem',
                      borderRadius: '0.35rem',
                      background: proj.accentColor,
                      color: '#111111',
                      fontWeight: 600,
                    }}
                  >
                    {proj.badge}
                  </span>
                  <span className="mono-tag" style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.68)' }}>
                    {proj.category}
                  </span>
                </div>

                {/* Uncropped Full 16:9 HD Thumbnail Frame */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 9',
                    background: '#08080c',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={proj.thumbnail}
                    alt={proj.title}
                    draggable={false}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </div>

                {/* Card Copy Below Thumbnail */}
                <div style={{ padding: '0.95rem 1.05rem 1.15rem' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontWeight: 400,
                      fontSize: isCenter ? '1.95rem' : '1.6rem',
                      lineHeight: 0.98,
                      margin: '0 0 0.35rem',
                    }}
                  >
                    {proj.title}
                  </h3>
                  <p
                    style={{
                      margin: '0 0 0.85rem',
                      fontSize: '0.84rem',
                      lineHeight: 1.45,
                      color: 'rgba(255,255,255,0.82)',
                    }}
                  >
                    {proj.impact}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono-tag" style={{ fontSize: '10px', color: proj.accentColor }}>
                      {isCenter ? 'INSPECT CASE STUDY →' : 'BRING TO CENTER →'}
                    </span>
                    <span className="mono-tag" style={{ fontSize: '10px', opacity: 0.65 }}>
                      {proj.index} / 0{FEATURED_PROJECTS.length}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.6rem',
          marginTop: '1rem',
        }}
      >
        {FEATURED_PROJECTS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Select ${p.title}`}
            style={{
              width: active === i ? '2rem' : '0.55rem',
              height: '0.55rem',
              borderRadius: '999px',
              background: active === i ? '#111111' : 'rgba(18,17,19,0.22)',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 110,
              background: 'rgba(17, 11, 20, 0.78)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(52rem, 100%)',
                maxHeight: '90vh',
                overflowX: 'hidden',
                overflowY: 'auto',
                borderRadius: '1.15rem',
                background: '#FAF6EE',
                color: '#111111',
                boxShadow: '0 36px 80px rgba(0,0,0,0.45)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 9',
                  background: '#08080c',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {modalShowReel ? (
                  <video
                    src={selectedReelSrc}
                    poster={selected.thumbnail}
                    controls
                    autoPlay
                    loop
                    playsInline
                    preload="auto"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <img
                    src={selected.thumbnail}
                    alt={selected.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setModalShowReel((r) => !r)}
                  className="mono-tag"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '999px',
                    background: modalShowReel ? '#EF4444' : '#111111',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255,255,255,0.22)',
                  }}
                >
                  {modalShowReel ? 'SHOW THUMBNAIL' : '▶ PLAY REEL'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    width: '2.5rem',
                    height: '2.5rem',
                    borderRadius: '999px',
                    background: '#111111',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ padding: 'clamp(1.35rem, 3vw, 2.25rem)' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.6rem',
                    alignItems: 'center',
                    marginBottom: '0.6rem',
                  }}
                >
                  <span
                    className="mono-tag"
                    style={{
                      padding: '0.28rem 0.6rem',
                      borderRadius: '0.35rem',
                      background: selected.accentColor,
                      color: '#111111',
                      fontWeight: 600,
                    }}
                  >
                    {selected.badge}
                  </span>
                  <span className="mono-tag" style={{ color: 'var(--ink-muted)' }}>
                    {selected.category}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)',
                    lineHeight: 1,
                    margin: '0 0 0.75rem',
                  }}
                >
                  {selected.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.98rem',
                    lineHeight: 1.6,
                    color: 'var(--ink-muted)',
                    margin: '0 0 1.25rem',
                  }}
                >
                  {selected.summary}
                </p>

                <div
                  style={{
                    padding: '0.95rem 1.1rem',
                    borderRadius: '0.65rem',
                    background: '#FFF2D9',
                    marginBottom: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                  }}
                >
                  <Sparkles size={16} color="#E83C84" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{selected.impact}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
                  {selected.stack.map((s) => (
                    <span
                      key={s}
                      className="mono-tag"
                      style={{
                        fontSize: '10px',
                        padding: '0.35rem 0.65rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(18,17,19,0.16)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mono-tag"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.85rem 1.35rem',
                    borderRadius: '0.45rem',
                    background: '#111111',
                    color: '#D9FF3F',
                    fontWeight: 600,
                  }}
                >
                  INSPECT REPOSITORY ON GITHUB <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .concave-track {
            grid-template-columns: 1fr !important;
          }
          .concave-side {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}

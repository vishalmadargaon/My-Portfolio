import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolio';

/* Skiper52 ExpandOnHover Horizontal Accordion Gallery — Uncropped Full Thumbnail Frame */
export function ExpandGallerySection() {
  const [expanded, setExpanded] = useState<string>(FEATURED_PROJECTS[0].id);

  return (
    <section
      id="expand"
      style={{
        padding: 'clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 3.5vw, 3.5rem)',
        background: '#FAF6EE',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        <div>
          <div className="mono-tag" style={{ color: '#2D45FF', marginBottom: '0.45rem' }}>
            ● SKIPER52 · EXPAND ON HOVER
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(2.2rem, 4.6vw, 4rem)',
              lineHeight: 0.96,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            Selected Works{' '}
            <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400 }}>
              Thumbnails
            </span>
          </h2>
        </div>

        <span className="mono-tag" style={{ color: 'var(--ink-muted)' }}>
          HOVER OR TAP ANY STRIP TO EXPAND
        </span>
      </div>

      <div
        className="expand-strip"
        style={{
          display: 'flex',
          gap: '0.75rem',
          height: 'clamp(24rem, 52vh, 32rem)',
          width: '100%',
        }}
      >
        {FEATURED_PROJECTS.map((proj) => {
          const isOpen = expanded === proj.id;
          return (
            <motion.div
              key={proj.id}
              onMouseEnter={() => setExpanded(proj.id)}
              onClick={() => setExpanded(proj.id)}
              animate={{
                flexGrow: isOpen ? 6.5 : 1,
              }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
              style={{
                position: 'relative',
                flexBasis: 0,
                minWidth: '3.6rem',
                borderRadius: '1rem',
                overflow: 'hidden',
                background: proj.cardBg,
                cursor: 'pointer',
                border: isOpen ? `2px solid ${proj.accentColor}` : '1px solid rgba(18,17,19,0.14)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Collapsed vertical bar */}
              {!isOpen && (
                <div
                  className="expand-collapsed-inner"
                  style={{
                    position: 'relative',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1.15rem 0',
                    color: '#FFFFFF',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={proj.thumbnail}
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: 0.28,
                      filter: 'blur(2px)',
                    }}
                  />
                  <span
                    className="mono-tag"
                    style={{ position: 'relative', zIndex: 2, color: proj.accentColor }}
                  >
                    {proj.index}
                  </span>
                  <span
                    className="mono-tag expand-collapsed-title"
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                      letterSpacing: '0.2em',
                    }}
                  >
                    {proj.title}
                  </span>
                </div>
              )}

              {/* Expanded Uncropped Full Thumbnail + Dedicated Info Footer */}
              {isOpen && (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    width: '100%',
                  }}
                >
                  {/* Full uncropped image area */}
                  <div
                    style={{
                      flex: 1,
                      minHeight: 0,
                      background: '#08080c',
                      padding: '0.6rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={proj.thumbnail}
                      alt={proj.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        borderRadius: '0.5rem',
                      }}
                    />
                  </div>

                  {/* Clean non-overlapping bottom details bar */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    style={{
                      padding: '0.95rem 1.25rem',
                      background: proj.cardBg,
                      color: '#FFFFFF',
                      borderTop: '1px solid rgba(255,255,255,0.12)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.85rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="mono-tag"
                        style={{ fontSize: '9.5px', color: proj.accentColor, marginBottom: '0.2rem' }}
                      >
                        {proj.index} · {proj.category}
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: 'clamp(1.25rem, 2.2vw, 1.7rem)',
                          lineHeight: 1.05,
                          margin: '0 0 0.2rem',
                        }}
                      >
                        {proj.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.82rem',
                          color: 'rgba(255,255,255,0.82)',
                        }}
                      >
                        {proj.impact}
                      </p>
                    </div>

                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mono-tag"
                      style={{
                        padding: '0.6rem 1rem',
                        borderRadius: '999px',
                        background: proj.accentColor,
                        color: '#111111',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        flexShrink: 0,
                      }}
                    >
                      GITHUB <ExternalLink size={13} />
                    </a>
                  </motion.div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 820px) {
          .expand-strip {
            flex-direction: column;
            height: auto !important;
          }
          .expand-strip > div {
            min-height: 4.2rem;
            flex-grow: 0 !important;
            flex-basis: auto !important;
          }
          .expand-collapsed-inner {
            flex-direction: row !important;
            padding: 0.95rem 1.15rem !important;
            gap: 0.75rem;
          }
          .expand-collapsed-title {
            writing-mode: horizontal-tb !important;
            transform: none !important;
            letter-spacing: 0.14em !important;
          }
        }
      `}</style>
    </section>
  );
}

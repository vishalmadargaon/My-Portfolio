import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { ArrowLeft, ArrowRight, MessageSquareQuote, Github } from 'lucide-react';
import { EXPERIENCE_DECK, LINKEDIN_SIGNAL, PROFILE } from '../data/portfolio';

const SILK_DARK_VERT = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(pos.x * 2.4 + uTime * 0.9) * 0.16 + cos(pos.y * 2.2 - uTime * 0.7) * 0.14;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const SILK_DARK_FRAG = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    float fold = sin(vUv.x * 8.0 + uTime * 0.65 + sin(vUv.y * 5.0 + uTime * 0.4)) * 0.5 + 0.5;
    vec3 base = vec3(0.085, 0.015, 0.10);
    vec3 plum = vec3(0.28, 0.06, 0.28);
    vec3 sheen = vec3(0.55, 0.16, 0.42);
    vec3 col = mix(base, plum, fold);
    col += sheen * pow(fold, 4.0) * 0.45;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const BADGE_STYLE = {
  yellow: { bg: '#F4C824', fg: '#111111' },
  cobalt: { bg: '#2D45FF', fg: '#FFFFFF' },
  lime: { bg: '#D9FF3F', fg: '#111111' },
  pink: { bg: '#E83C84', fg: '#FFFFFF' },
};

/* Vivant "After Dark / The Evening Edit" + Skiper48 Card Swipe Deck + LinkedIn & 1,037 GitHub Heatmap */
export function EveningDarkSection() {
  const silkRef = useRef<HTMLDivElement>(null);
  const [deckIdx, setDeckIdx] = useState(0);

  useEffect(() => {
    const el = silkRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const w = el.clientWidth || window.innerWidth;
    const h = el.clientHeight || 720;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 2.6;

    const uniforms = { uTime: { value: 0 } };
    const geo = new THREE.PlaneGeometry(7, 4.5, 48, 48);
    const mat = new THREE.ShaderMaterial({
      vertexShader: SILK_DARK_VERT,
      fragmentShader: SILK_DARK_FRAG,
      uniforms,
    });
    scene.add(new THREE.Mesh(geo, mat));

    const onResize = () => {
      if (!el || !renderer) return;
      const nw = el.clientWidth || window.innerWidth;
      const nh = el.clientHeight || 720;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const animate = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer?.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
      }
    };
  }, []);

  const prevCard = () => setDeckIdx((i) => (i - 1 + EXPERIENCE_DECK.length) % EXPERIENCE_DECK.length);
  const nextCard = () => setDeckIdx((i) => (i + 1) % EXPERIENCE_DECK.length);

  return (
    <section
      id="evening"
      style={{
        position: 'relative',
        background: '#1D0620',
        color: '#FFFFFF',
        overflow: 'hidden',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
      }}
    >
      {/* Vivant Wavy Organic Silk Curve Divider */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          display: 'block',
          width: '100%',
          height: 'clamp(48px, 6vw, 90px)',
          background: '#FAF6EE',
          position: 'relative',
          zIndex: 4,
        }}
      >
        <path
          d="M0,45 C240,120 480,-10 760,55 C1040,120 1260,15 1440,55 L1440,120 L0,120 Z"
          fill="#1D0620"
        />
      </svg>

      {/* Flowing WebGL Dark Silk Background */}
      <div
        ref={silkRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.72,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          padding: 'clamp(2.5rem, 5vw, 4.5rem) clamp(1.25rem, 3.5vw, 3.5rem) 0',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: '2.75rem',
          }}
        >
          <div>
            <div className="mono-tag" style={{ color: '#F4C824', marginBottom: '0.5rem' }}>
              ● AFTER DARK · PRODUCTION &amp; RECOGNITION
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(2.6rem, 5.5vw, 4.75rem)',
                lineHeight: 0.94,
                margin: 0,
              }}
            >
              The Engineering <em style={{ color: '#D9FF3F' }}>Edit</em>
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <button
              type="button"
              onClick={prevCard}
              aria-label="Previous experience card"
              style={{
                width: '2.6rem',
                height: '2.6rem',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.28)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={nextCard}
              aria-label="Next experience card"
              style={{
                width: '2.6rem',
                height: '2.6rem',
                borderRadius: '999px',
                background: '#FFFFFF',
                color: '#111111',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Two-column layout: Left LinkedIn & GitHub Signal Spotlight; Right Skiper48 Card Swipe Deck */}
        <div className="evening-grid">
          {/* Left: LinkedIn Recognition + 1,037 GitHub Heatmap */}
          <div
            style={{
              background: 'rgba(17, 6, 20, 0.72)',
              backdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: '1.15rem',
              padding: 'clamp(1.35rem, 3vw, 2rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <span
                  className="mono-tag"
                  style={{
                    padding: '0.3rem 0.65rem',
                    borderRadius: '0.35rem',
                    background: '#F4C824',
                    color: '#111111',
                    fontWeight: 600,
                  }}
                >
                  LINKEDIN SIGNAL
                </span>
                <span className="mono-tag" style={{ color: 'rgba(255,255,255,0.72)' }}>
                  {LINKEDIN_SIGNAL.followers} FOLLOWERS · {LINKEDIN_SIGNAL.connections} CONNECTIONS
                </span>
              </div>

              {/* Verified comment spotlight from Christopher Brox (Antigravity at Google DeepMind) */}
              <div
                style={{
                  padding: '1.15rem',
                  borderRadius: '0.9rem',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(217,255,63,0.32)',
                  marginBottom: '1.25rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', marginBottom: '0.55rem' }}>
                  <MessageSquareQuote size={16} color="#D9FF3F" />
                  <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    {LINKEDIN_SIGNAL.quoteAuthor}
                  </span>
                  <span className="mono-tag" style={{ fontSize: '9.5px', color: '#D9FF3F' }}>
                    · {LINKEDIN_SIGNAL.quoteRole}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1.75rem',
                    lineHeight: 1.1,
                    color: '#FFFFFF',
                    marginBottom: '0.55rem',
                  }}
                >
                  &ldquo;{LINKEDIN_SIGNAL.quoteText}&rdquo;
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5, color: 'rgba(255,255,255,0.78)' }}>
                  {LINKEDIN_SIGNAL.context}
                </p>
              </div>
            </div>

            {/* 1,037 GitHub Contributions Heatmap Visual */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.65rem',
                }}
              >
                <span
                  className="mono-tag"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D9FF3F' }}
                >
                  <Github size={14} /> 1,037 CONTRIBUTIONS (2026)
                </span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mono-tag"
                  style={{ fontSize: '10px', borderBottom: '1px solid rgba(255,255,255,0.35)' }}
                >
                  LINKEDIN ↗
                </a>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(26, minmax(0, 1fr))',
                  gap: '3px',
                  padding: '0.65rem',
                  borderRadius: '0.65rem',
                  background: '#0d0810',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {Array.from({ length: 130 }).map((_, idx) => {
                  const level = (idx * 7 + (idx % 5) * 3) % 11;
                  const bg =
                    level > 8
                      ? '#39d353'
                      : level > 5
                        ? '#26a641'
                        : level > 2
                          ? '#006d32'
                          : '#161b22';
                  return (
                    <span
                      key={idx}
                      style={{
                        display: 'block',
                        aspectRatio: '1 / 1',
                        borderRadius: '2px',
                        background: bg,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Skiper48 Interactive Swipeable & Draggable Card Deck */}
          <div className="evening-deck-wrap" style={{ position: 'relative', minHeight: '28rem' }}>
            {EXPERIENCE_DECK.map((card, i) => {
              const rel = (i - deckIdx + EXPERIENCE_DECK.length) % EXPERIENCE_DECK.length;
              const isFront = rel === 0;
              const badgeColors = BADGE_STYLE[card.badgeTone];
              return (
                <motion.div
                  key={card.id}
                  drag={isFront ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 55) nextCard();
                  }}
                  onClick={() => (isFront ? nextCard() : setDeckIdx(i))}
                  animate={{
                    scale: 1 - rel * 0.045,
                    y: rel * 14,
                    x: rel * 8,
                    rotate: rel === 0 ? 0 : rel % 2 === 1 ? 2.2 : -2,
                    zIndex: EXPERIENCE_DECK.length - rel,
                    opacity: rel > 3 ? 0 : 1 - rel * 0.14,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '1.15rem',
                    background: '#FFFFFF',
                    color: '#111111',
                    padding: 'clamp(1.4rem, 3vw, 2.25rem)',
                    border: `2px solid ${isFront ? card.accent : 'rgba(18,17,19,0.12)'}`,
                    boxShadow: '0 28px 60px -18px rgba(0,0,0,0.55)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: isFront ? 'grab' : 'pointer',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <span
                        className="mono-tag"
                        style={{
                          padding: '0.32rem 0.7rem',
                          borderRadius: '0.35rem',
                          background: badgeColors.bg,
                          color: badgeColors.fg,
                          fontWeight: 600,
                        }}
                      >
                        {card.badge}
                      </span>
                      <span className="mono-tag" style={{ color: 'rgba(18,17,19,0.55)' }}>
                        {card.period}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: 'clamp(1.65rem, 3vw, 2.3rem)',
                        lineHeight: 1.02,
                        margin: '0 0 0.35rem',
                      }}
                    >
                      {card.company}
                    </h3>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: '1.35rem',
                        color: '#2D45FF',
                        marginBottom: '1rem',
                      }}
                    >
                      {card.role}
                    </div>

                    <ul style={{ margin: 0, paddingLeft: '1.15rem', lineHeight: 1.6, fontSize: '0.92rem' }}>
                      {card.bullets.map((b) => (
                        <li key={b} style={{ marginBottom: '0.45rem' }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '1rem',
                      borderTop: '1px solid rgba(18,17,19,0.12)',
                    }}
                  >
                    <span className="mono-tag" style={{ fontWeight: 600 }}>
                      {card.metric}
                    </span>
                    <span className="mono-tag" style={{ color: 'rgba(18,17,19,0.55)' }}>
                      SWIPE OR CLICK ({i + 1}/{EXPERIENCE_DECK.length}) →
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .evening-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: clamp(1.5rem, 3.5vw, 3rem);
          align-items: stretch;
        }
        @media (max-width: 960px) {
          .evening-grid {
            grid-template-columns: 1fr;
          }
          .evening-deck-wrap {
            min-height: 31rem !important;
            margin-right: 0.35rem;
          }
        }
        @media (max-width: 500px) {
          .evening-deck-wrap {
            min-height: 33.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}

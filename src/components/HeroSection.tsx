import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { COFOUNDER_VENTURE, HERO_METRICS, PROFILE } from '../data/portfolio';
import { HangingIdCard } from './HangingIdCard';
import { RollingHeadline, RollingTextMarquee, TextRoll } from './RollingText';

/* Skiper37 AnimatedNumber */
function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const bgCanvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bgCanvasRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const w = el.clientWidth || window.innerWidth;
    const h = el.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 7;

    const amb = new THREE.AmbientLight(0xffffff, 0.9);
    const key = new THREE.DirectionalLight(0xf4c824, 2.2);
    key.position.set(4, 5, 4);
    const pink = new THREE.PointLight(0xe83c84, 3.5, 18);
    pink.position.set(-4, -2, 3);
    scene.add(amb, key, pink);

    // Floating iridescent Soft-Cycle / Vivant 3D bubbles & torus forms
    const meshes: { m: THREE.Mesh; speed: number; baseY: number }[] = [];
    const colors = [0xf4c824, 0x2d45ff, 0xe83c84, 0x8fe0b4, 0xd9ff3f];
    const geometries = [
      new THREE.TorusGeometry(0.65, 0.22, 24, 60),
      new THREE.SphereGeometry(0.48, 32, 32),
      new THREE.IcosahedronGeometry(0.55, 0),
    ];

    for (let i = 0; i < 8; i++) {
      const geo = geometries[i % geometries.length];
      const mat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.22,
        metalness: 0.35,
        transparent: true,
        opacity: 0.32,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const x = (Math.random() - 0.5) * 11;
      const y = (Math.random() - 0.5) * 5.5;
      const z = -1.5 - Math.random() * 2.5;
      mesh.position.set(x, y, z);
      scene.add(mesh);
      meshes.push({ m: mesh, speed: 0.4 + Math.random() * 0.6, baseY: y });
    }

    const onResize = () => {
      if (!el || !renderer) return;
      const nw = el.clientWidth || window.innerWidth;
      const nh = el.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const animate = () => {
      const t = clock.getElapsedTime();
      meshes.forEach((item, idx) => {
        item.m.rotation.x = t * 0.3 * item.speed;
        item.m.rotation.y = t * 0.4 * item.speed;
        item.m.position.y = item.baseY + Math.sin(t * item.speed + idx) * 0.38;
      });
      renderer?.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      geometries.forEach((g) => g.dispose());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      style={{
        position: 'relative',
        minHeight: '100svh',
        paddingTop: '4.4rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        background:
          'radial-gradient(65% 65% at 78% 35%, rgba(232, 60, 132, 0.18), transparent 60%), radial-gradient(60% 60% at 20% 75%, rgba(143, 224, 180, 0.28), transparent 60%), linear-gradient(135deg, #FAF6EE 0%, #FFF2D9 52%, #FCE4EC 100%)',
      }}
    >
      {/* Ambient 3D floating geometry layer */}
      <div
        ref={bgCanvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          padding: 'clamp(0.85rem, 1.8vw, 1.55rem) clamp(1.25rem, 3.5vw, 3.5rem) clamp(0.75rem, 1.5vw, 1.25rem)',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.85fr',
          gap: 'clamp(1.5rem, 3.5vw, 3.5rem)',
          alignItems: 'center',
        }}
        className="hero-split-grid"
      >
        {/* Left: Soft Cycle kinetic headline + Genz4U Co-Founder + Skiper37 animated counters */}
        <div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.55rem',
              marginBottom: '0.85rem',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.4rem 0.85rem',
                borderRadius: '999px',
                background: '#111111',
                color: '#D9FF3F',
              }}
            >
              <span className="mono-tag" style={{ fontSize: '10px' }}>
                ● BENGALURU · PRODUCTION AI &amp; UI/UX
              </span>
            </div>

            <motion.a
              href={COFOUNDER_VENTURE.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.32rem 0.85rem 0.32rem 0.38rem',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.86)',
                border: '1.5px solid rgba(255, 43, 18, 0.32)',
                boxShadow: '0 8px 20px -10px rgba(255, 43, 18, 0.35)',
                color: '#111111',
              }}
            >
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '999px',
                  background: '#FF2B12',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: '7.5px',
                  letterSpacing: '-0.04em',
                  flexShrink: 0,
                }}
              >
                g4u
              </span>
              <span className="mono-tag" style={{ fontSize: '10px', fontWeight: 700, color: '#111111' }}>
                {COFOUNDER_VENTURE.role.toUpperCase()} · {COFOUNDER_VENTURE.displayName.toUpperCase()}
              </span>
              <ArrowUpRight size={12} color="#FF2B12" />
            </motion.a>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(2.55rem, 4.9vw, 4.65rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.035em',
              margin: '0 0 0.85rem',
            }}
          >
            <RollingHeadline immediate text="Fresh Out Of The" />{' '}
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontWeight: 400,
                color: '#2D45FF',
              }}
            >
              Neural
            </span>{' '}
            <RollingHeadline immediate text="Loop." />
          </motion.h1>

          <p
            style={{
              margin: '0 0 1.05rem',
              maxWidth: '36rem',
              fontSize: 'clamp(0.95rem, 1.15vw, 1.05rem)',
              lineHeight: 1.5,
              color: 'var(--ink-muted)',
            }}
          >
            {PROFILE.heroSub}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.05rem' }}>
            <a
              href="#work"
              className="mono-tag"
              style={{
                padding: '0.78rem 1.25rem',
                borderRadius: '0.45rem',
                background: '#111111',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: 600,
              }}
            >
              <TextRoll hoverColor="#D9FF3F">EXPLORE THE WORK</TextRoll> <ArrowDownRight size={15} color="#D9FF3F" />
            </a>
            <a
              href="#story"
              className="mono-tag"
              style={{
                padding: '0.78rem 1.2rem',
                borderRadius: '0.45rem',
                border: '1.5px solid #111111',
                background: '#F4C824',
                color: '#111111',
                fontWeight: 600,
              }}
            >
              <TextRoll hoverColor="#2D45FF">SCROLL REVEAL</TextRoll>
            </a>
          </div>

          {/* Co-Founder @ Genz4U Studio Spotlight Strip */}
          <motion.a
            href={COFOUNDER_VENTURE.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3, borderColor: '#FF2B12' }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              flexWrap: 'wrap',
              maxWidth: '36rem',
              marginBottom: '1.15rem',
              padding: '0.7rem 0.95rem',
              borderRadius: '0.9rem',
              background: 'rgba(255, 255, 255, 0.78)',
              backdropFilter: 'blur(14px)',
              border: '1.5px solid rgba(18, 17, 19, 0.12)',
              boxShadow: '0 14px 32px -18px rgba(17, 17, 17, 0.25)',
              color: '#111111',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0, flex: '1 1 16rem' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  background: 'radial-gradient(circle at 30% 25%, #FF4E2A 0%, #FF240E 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 8px 20px -6px rgba(255, 36, 14, 0.55)',
                  border: '2px solid #FFFFFF',
                  padding: '0 4px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '9px',
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                  }}
                >
                  genz4u
                </span>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '0.98rem',
                      letterSpacing: '-0.02em',
                      color: '#111111',
                    }}
                  >
                    Co-Founder of {COFOUNDER_VENTURE.displayName}
                  </span>
                  <span
                    className="mono-tag"
                    style={{
                      fontSize: '8.5px',
                      padding: '0.16rem 0.48rem',
                      borderRadius: '999px',
                      background: 'rgba(255, 43, 18, 0.1)',
                      color: '#D9220C',
                      fontWeight: 700,
                    }}
                  >
                    {COFOUNDER_VENTURE.handle}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: '0.79rem',
                    lineHeight: 1.4,
                    color: 'var(--ink-muted)',
                    marginTop: '0.15rem',
                  }}
                >
                  <strong style={{ color: '#FF2B12', fontWeight: 700 }}>{COFOUNDER_VENTURE.headline}</strong>{' '}
                  {COFOUNDER_VENTURE.motto} · {COFOUNDER_VENTURE.pillars.join(' | ')}
                </div>
              </div>
            </div>

            <span
              className="mono-tag"
              style={{
                fontSize: '9.5px',
                padding: '0.42rem 0.72rem',
                borderRadius: '999px',
                background: '#111111',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.32rem',
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              genz4u.pages.dev <ArrowUpRight size={11} color="#FF4E2A" />
            </span>
          </motion.a>

          {/* Skiper37 Animated Numbers */}
          <div
            className="hero-metrics-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '1.15rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(18,17,19,0.14)',
              maxWidth: '34rem',
            }}
          >
            {HERO_METRICS.map((m) => (
              <div key={m.label}>
                <div
                  className="hero-metric-val"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: 'clamp(1.32rem, 2.8vw, 2.45rem)',
                    lineHeight: 1,
                  }}
                >
                  <AnimatedNumber target={m.value} suffix={m.suffix} />
                </div>
                <div
                  className="mono-tag hero-metric-label"
                  style={{ fontSize: '10px', color: 'var(--ink-muted)', marginTop: '0.35rem' }}
                >
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Hanging Physics ID Card */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <HangingIdCard />
        </div>
      </div>

      {/* Dual-Track Velocity-Reactive Rolling Text Marquee */}
      <div style={{ position: 'relative', zIndex: 5 }}>
        <RollingTextMarquee
          items={[
            'CO-FOUNDER OF GENZ4U · WE GROW DIGITAL',
            'AI AGENTS DEPLOYED FOR THE UNPLANNED MOMENT',
            'CARBON · ARGON · CHATGPT ASTRA',
            'BRANDS · WEBSITES · DIGITAL EXPERIENCES',
          ]}
        />
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-split-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 560px) {
          .hero-metrics-grid {
            gap: 0.65rem !important;
          }
          .hero-metric-val {
            font-size: 1.2rem !important;
          }
          .hero-metric-label {
            font-size: 8.5px !important;
            letter-spacing: 0.08em !important;
          }
        }
      `}</style>
    </section>
  );
}

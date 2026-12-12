import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'top', num: '01', label: 'HERO' },
  { id: 'story', num: '02', label: 'STORY' },
  { id: 'capabilities', num: '03', label: 'BOTS' },
  { id: 'work', num: '04', label: 'WORK' },
  { id: 'expand', num: '05', label: 'GALLERY' },
  { id: 'skiper29', num: '06', label: 'REELS' },
  { id: 'evening', num: '07', label: 'EXP' },
  { id: 'closing', num: '08', label: 'HIRE' },
];

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [activeId, setActiveId] = useState('top');
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setPct(Math.round(v * 100));
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.15, 0.4, 0.65], rootMargin: '-15% 0px -35% 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Top Viewport Precision Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          zIndex: 95,
          transformOrigin: '0% 50%',
          scaleX: smoothScale,
          background: 'linear-gradient(90deg, #2D45FF 0%, #E83C84 48%, #D9FF3F 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Desktop Right-Edge Kinetic Chapter Rail */}
      <aside
        className="chapter-scroll-rail"
        aria-label="Section scroll progress"
        style={{
          position: 'fixed',
          right: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 62,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.42rem',
          padding: '0.65rem 0.42rem',
          borderRadius: '999px',
          background: 'rgba(17, 17, 21, 0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.22)',
        }}
      >
        <span
          className="mono-tag"
          style={{
            fontSize: '8px',
            color: '#D9FF3F',
            marginBottom: '0.15rem',
            letterSpacing: '0.06em',
          }}
        >
          {String(pct).padStart(2, '0')}%
        </span>

        {CHAPTERS.map((chap) => {
          const isActive = chap.id === activeId;
          return (
            <a
              key={chap.id}
              href={`#${chap.id}`}
              title={`${chap.num} · ${chap.label}`}
              aria-label={`Jump to ${chap.label}`}
              style={{
                width: isActive ? '10px' : '6px',
                height: isActive ? '20px' : '6px',
                borderRadius: '999px',
                background: isActive ? '#D9FF3F' : 'rgba(255, 255, 255, 0.38)',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: isActive ? '0 0 10px rgba(217, 255, 63, 0.7)' : 'none',
              }}
            />
          );
        })}
      </aside>

      <style>{`
        @media (max-width: 1180px) {
          .chapter-scroll-rail {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}

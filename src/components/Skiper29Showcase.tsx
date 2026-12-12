import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FEATURED_PROJECTS, ProjectCardData } from '../data/portfolio';
import { TextRoll } from './RollingText';
import { prefetchReel, useResolvedReelSrc, warmAllReels } from '../utils/reelCache';

function HoverReelCard({
  project,
  isActive,
  onSelect,
  onOpenModal,
}: {
  project: ProjectCardData;
  isActive: boolean;
  onSelect: () => void;
  onOpenModal: () => void;
}) {
  const vidRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const { src: resolvedSrc } = useResolvedReelSrc(project.reelUrl);

  const handleEnter = () => {
    setHovered(true);
    onSelect();
    prefetchReel(project.reelUrl);
    const v = vidRef.current;
    if (v) {
      if (v.readyState >= 2) setFrameReady(true);
      try {
        v.currentTime = 0;
      } catch {
        // Seek will apply once metadata is ready
      }
      v.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    const v = vidRef.current;
    if (v) {
      v.pause();
    }
  };

  const showVideo = hovered && frameReady;

  return (
    <motion.div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onPointerDown={() => prefetchReel(project.reelUrl)}
      onClick={onOpenModal}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{
        position: 'relative',
        borderRadius: '0.85rem',
        overflow: 'hidden',
        backgroundColor: '#0c0c10',
        border: isActive ? `2px solid ${project.accentColor}` : '1px solid rgba(0,0,0,0.14)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ position: 'relative', aspectRatio: '16 / 9', backgroundColor: '#08080c' }}>
        <img
          src={project.thumbnail}
          alt={project.title}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: showVideo ? 0 : 1,
            transition: 'opacity 0.2s ease',
          }}
        />
        <video
          ref={vidRef}
          src={resolvedSrc}
          poster={project.thumbnail}
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={() => setFrameReady(true)}
          onLoadedData={() => setFrameReady(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            opacity: showVideo ? 1 : 0,
            transition: 'opacity 0.2s ease',
          }}
        />

        <span
          className="mono-tag"
          style={{
            position: 'absolute',
            top: '0.5rem',
            left: '0.5rem',
            zIndex: 3,
            fontSize: '8.5px',
            padding: '0.2rem 0.5rem',
            borderRadius: '999px',
            backgroundColor: hovered ? '#EF4444' : 'rgba(12,12,16,0.78)',
            color: '#FFFFFF',
          }}
        >
          {hovered ? '● PLAYING REEL' : 'HOVER TO PLAY'}
        </span>
      </div>

      <div
        style={{
          padding: '0.65rem 0.75rem',
          backgroundColor: '#121216',
          color: '#F9F7EF',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.86rem',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {project.title}
          </div>
          <div className="mono-tag" style={{ fontSize: '8.5px', color: project.accentColor }}>
            {project.index} / 0{FEATURED_PROJECTS.length}
          </div>
        </div>
        <Play size={13} fill={project.accentColor} stroke={project.accentColor} />
      </div>
    </motion.div>
  );
}

/* Exact Skiper29 Scroll Choreography & Styling + Hover-to-Play Paged Watch Reel */
export function Skiper29Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const trailerWrapRef = useRef<HTMLDivElement>(null);
  const stageVideoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [reelOpen, setReelOpen] = useState(false);
  const [reelIdx, setReelIdx] = useState(0);
  const [stageHovered, setStageHovered] = useState(false);
  const [modalMuted, setModalMuted] = useState(false);

  // 1. Hero 70vh Parallax Image (translateY 0% -> 30%)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroWrapRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '30%']);

  // 2. Inverse Parallax Trailer Box (outer scale 1 -> 0.7, inner media scale 1 -> 1.3)
  const { scrollYProgress: trailerProgress } = useScroll({
    target: trailerWrapRef,
    offset: ['start end', 'end start'],
  });
  const outerScale = useTransform(trailerProgress, [0.15, 0.85], [1, 0.7]);
  const innerScale = useTransform(trailerProgress, [0.15, 0.85], [1, 1.3]);

  const activeProj = FEATURED_PROJECTS[reelIdx];
  const { src: activeReelSrc } = useResolvedReelSrc(activeProj.reelUrl);

  // Proactively warm all compact faststart reels in memory when approaching #skiper29 (or shortly after load)
  useEffect(() => {
    const el = sectionRef.current;
    let started = false;
    const triggerWarm = () => {
      if (started) return;
      started = true;
      void warmAllReels();
    };

    const timer = setTimeout(triggerWarm, 1800);
    if (!el || typeof IntersectionObserver === 'undefined') {
      return () => clearTimeout(timer);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          triggerWarm();
          io.disconnect();
        }
      },
      { rootMargin: '1600px 0px' }
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const v = stageVideoRef.current;
    if (!v) return;
    if (stageHovered) {
      prefetchReel(activeProj.reelUrl);
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [stageHovered, reelIdx, activeProj.reelUrl, activeReelSrc]);

  useEffect(() => {
    if (!reelOpen) return;
    const v = modalVideoRef.current;
    if (!v) return;
    v.muted = modalMuted;
    v.play().catch(() => {
      // Mobile browsers block unmuted autoPlay on some taps; fallback cleanly to muted immediate play
      v.muted = true;
      setModalMuted(true);
      v.play().catch(() => {});
    });
  }, [reelOpen, reelIdx, activeReelSrc]);

  return (
    <section
      ref={sectionRef}
      id="skiper29"
      style={{
        backgroundColor: '#F9F7EF',
        color: '#000000',
        paddingBottom: 'clamp(4rem, 8vw, 7rem)',
        overflow: 'hidden',
      }}
    >
      {/* Organic wavy rounded-rectangle SVG clipPath (Skiper29 signature mask) */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <clipPath id="skiper29-video-mask" clipPathUnits="objectBoundingBox">
            <path d="M 0.024,0.032 C 0.18,0.012 0.38,0.022 0.52,0.014 C 0.70,0.006 0.86,0.024 0.974,0.030 C 0.992,0.034 0.996,0.16 0.994,0.48 C 0.992,0.78 0.994,0.94 0.976,0.968 C 0.84,0.986 0.65,0.976 0.49,0.986 C 0.30,0.994 0.14,0.976 0.026,0.970 C 0.008,0.964 0.004,0.82 0.006,0.50 C 0.008,0.20 0.006,0.044 0.024,0.032 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* 1. 70vh Parallax Editorial Portrait Strip */}
      <div
        ref={heroWrapRef}
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-end',
          height: '70vh',
          width: '100%',
          overflow: 'hidden',
          backgroundColor: '#111111',
        }}
      >
        <motion.img
          src="/images/vishal-suit-bw.jpg"
          alt="Vishal Madargaon Studio Reel"
          style={{
            y: heroImgY,
            width: '100%',
            height: '100vh',
            objectFit: 'cover',
            objectPosition: '50% 24%',
            filter: 'contrast(1.08) brightness(0.9)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.88), transparent)',
            pointerEvents: 'none',
          }}
        />

        <a
          href="#work"
          style={{
            position: 'absolute',
            top: '2rem',
            left: 'clamp(1.25rem, 3.5vw, 3rem)',
            zIndex: 5,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            color: '#F9F7EF',
          }}
        >
          <span
            style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '999px',
              backgroundColor: '#F9F7EF',
              color: '#000000',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'rotate(180deg)',
            }}
          >
            <ArrowDown size={14} />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            All Work
          </span>
        </a>
      </div>

      {/* 2. Roman Eyebrow + Border-Flush Display Title + Down-Arrow Circle */}
      <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.88rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '2.25rem',
          }}
        >
          AGENTIC REEL · HOVER TO PLAY
        </div>

        <h2
          className="skiper29-flush-heading"
          style={{
            borderTop: '1px solid rgba(0,0,0,0.18)',
            borderBottom: '1px solid rgba(0,0,0,0.18)',
            margin: 0,
          }}
        >
          VISHAL STUDIO X
        </h2>

        <div style={{ marginTop: '1.15rem', display: 'flex', justifyContent: 'center' }}>
          <a
            href="#skiper29-trailer"
            aria-label="Scroll to showcase"
            style={{
              width: '2.1rem',
              height: '2.1rem',
              borderRadius: '999px',
              backgroundColor: '#000000',
              color: '#F9F7EF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowDown size={14} />
          </a>
        </div>
      </div>

      {/* 3. Inverse-Scaled Organic-Masked Hover-to-Play Watch Reel Stage */}
      <div
        id="skiper29-trailer"
        ref={trailerWrapRef}
        style={{
          marginTop: 'clamp(3.5rem, 7vw, 6rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0 clamp(1rem, 3vw, 2rem)',
        }}
      >
        <motion.div
          onMouseEnter={() => setStageHovered(true)}
          onMouseLeave={() => setStageHovered(false)}
          onClick={() => setReelOpen(true)}
          style={{
            scale: outerScale,
            clipPath: 'url(#skiper29-video-mask)',
            WebkitClipPath: 'url(#skiper29-video-mask)',
            position: 'relative',
            width: 'min(74rem, 100%)',
            aspectRatio: '16 / 9',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            backgroundColor: '#0b0b0f',
          }}
        >
          {/* Scaled media layer (Thumbnail -> Live Video on Hover) */}
          <motion.div
            style={{
              scale: innerScale,
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
            }}
          >
            <img
              src={activeProj.thumbnail}
              alt={`${activeProj.title} Showcase`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: stageHovered ? 0 : 1,
                transition: 'opacity 0.28s ease',
              }}
            />
            <video
              ref={stageVideoRef}
              src={activeReelSrc}
              poster={activeProj.thumbnail}
              muted
              loop
              playsInline
              preload="auto"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                backgroundColor: '#09090d',
                opacity: stageHovered ? 1 : 0,
                transition: 'opacity 0.28s ease',
              }}
            />
          </motion.div>

          {/* Subtle vignette when idle */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: stageHovered ? 'rgba(0,0,0,0.08)' : 'rgba(0,0,0,0.34)',
              transition: 'background-color 0.3s ease',
              pointerEvents: 'none',
            }}
          />

          {/* Centered Red Play Triangle + WATCH SHOWREEL (fades neatly to a top-right badge when hovered so the video is unobstructed) */}
          <motion.div
            animate={{
              opacity: stageHovered ? 0 : 1,
              scale: stageHovered ? 0.92 : 1,
            }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'relative',
              zIndex: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              color: '#EF4444',
              padding: '1rem',
              pointerEvents: 'none',
            }}
          >
            <div style={{ marginBottom: '0.65rem' }}>
              <Play size={76} fill="#EF4444" stroke="#EF4444" />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.88rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginBottom: '0.35rem',
              }}
            >
              HOVER TO PLAY · {activeProj.title.toUpperCase()}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 'clamp(1.75rem, 4vw, 3.25rem)',
                lineHeight: 0.92,
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
              }}
            >
              WATCH SHOWREEL
            </span>
          </motion.div>

          {/* Live HUD indicator while hovering */}
          {stageHovered && (
            <div
              className="mono-tag"
              style={{
                position: 'absolute',
                bottom: '1.25rem',
                right: '1.75rem',
                zIndex: 5,
                padding: '0.4rem 0.85rem',
                borderRadius: '999px',
                backgroundColor: 'rgba(17,17,22,0.85)',
                color: '#FFFFFF',
                border: '1px solid rgba(239,68,68,0.7)',
              }}
            >
              ● PLAYING REEL · CLICK FOR AUDIO
            </div>
          )}
        </motion.div>

        {/* Paged Watch Reel Selector Strip — Hover any card to play its reel! */}
        <div
          style={{
            width: 'min(74rem, 100%)',
            marginTop: '1.5rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.85rem',
            }}
          >
            <span className="mono-tag" style={{ color: 'rgba(0,0,0,0.65)' }}>
              PAGED WATCH REELS · HOVER ANY CARD TO PLAY INLINE
            </span>
            <span className="mono-tag" style={{ color: '#EF4444' }}>
              0{reelIdx + 1} / 0{FEATURED_PROJECTS.length} ACTIVE
            </span>
          </div>

          <div
            className="paged-reels-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.95rem',
            }}
          >
            {FEATURED_PROJECTS.map((proj, idx) => (
              <HoverReelCard
                key={proj.id}
                project={proj}
                isActive={reelIdx === idx}
                onSelect={() => setReelIdx(idx)}
                onOpenModal={() => {
                  setReelIdx(idx);
                  setReelOpen(true);
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 4. Stacked Border-Flush Category Rows */}
      <div style={{ marginTop: 'clamp(3.5rem, 7vw, 6.5rem)' }}>
        <div
          className="skiper29-flush-heading"
          style={{ borderTop: '1px solid rgba(0,0,0,0.18)' }}
        >
          PRODUCTION AI
        </div>
        <div
          className="skiper29-flush-heading"
          style={{ borderTop: '1px solid rgba(0,0,0,0.18)' }}
        >
          CARBON · ARGON · ASTRA
        </div>
        <div
          className="skiper29-flush-heading"
          style={{
            borderTop: '1px solid rgba(0,0,0,0.18)',
            borderBottom: '1px solid rgba(0,0,0,0.18)',
          }}
        >
          3D WEBGL SYSTEMS
        </div>
      </div>

      {/* 5. Skiper29 Minimal Sitemap Strip with TextRoll */}
      <div style={{ marginTop: 'clamp(4rem, 7vw, 6.5rem)', textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.85rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '1.25rem',
          }}
        >
          INDEX
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
          {[
            { label: 'WORK', href: '#work' },
            { label: 'STORY', href: '#story' },
            { label: 'BOTS', href: '#capabilities' },
            { label: 'GALLERY', href: '#expand' },
            { label: 'EXPERIENCE', href: '#evening' },
            { label: 'CONTACT', href: '#closing' },
          ].map((item) => (
            <a key={item.label} href={item.href} className="skiper29-sitemap-link">
              <TextRoll hoverColor="#EF4444">{item.label}</TextRoll>
            </a>
          ))}
        </div>
      </div>

      {/* Interactive Showreel Lightbox Video Player */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReelOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 120,
              backgroundColor: 'rgba(10, 10, 14, 0.88)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(58rem, 100%)',
                borderRadius: '1rem',
                overflow: 'hidden',
                backgroundColor: '#111114',
                color: '#F9F7EF',
                border: '1px solid rgba(255,255,255,0.14)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.85rem 1.25rem',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <span className="mono-tag" style={{ color: '#EF4444' }}>
                  ● SHOWREEL {activeProj.index} / 0{FEATURED_PROJECTS.length} — {activeProj.title}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setModalMuted((m) => !m)}
                    aria-label={modalMuted ? 'Unmute reel' : 'Mute reel'}
                    style={{
                      width: '2.1rem',
                      height: '2.1rem',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {modalMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReelOpen(false)}
                    aria-label="Close showreel"
                    style={{
                      width: '2.1rem',
                      height: '2.1rem',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div style={{ position: 'relative', aspectRatio: '16 / 9', backgroundColor: '#000000' }}>
                <video
                  ref={modalVideoRef}
                  key={activeProj.id}
                  src={activeReelSrc}
                  poster={activeProj.thumbnail}
                  controls
                  autoPlay
                  loop
                  muted={modalMuted}
                  playsInline
                  preload="auto"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>

              <div
                style={{
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <button
                    type="button"
                    onClick={() =>
                      setReelIdx((i) => (i - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length)
                    }
                    style={{
                      width: '2.35rem',
                      height: '2.35rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.22)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    aria-label="Previous reel project"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setReelIdx((i) => (i + 1) % FEATURED_PROJECTS.length)}
                    style={{
                      width: '2.35rem',
                      height: '2.35rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.22)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    aria-label="Next reel project"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <span style={{ fontSize: '0.9rem', color: 'rgba(249,247,239,0.8)' }}>
                    {activeProj.impact}
                  </span>
                </div>

                <a
                  href={activeProj.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mono-tag"
                  style={{
                    padding: '0.6rem 1.05rem',
                    borderRadius: '999px',
                    backgroundColor: '#EF4444',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  REPO <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .skiper29-flush-heading {
          width: 100%;
          padding: 0.45rem 0.5rem;
          text-align: center;
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: clamp(1.32rem, 6.2vw, 5.5rem);
          line-height: 0.94;
          letter-spacing: -0.03em;
          white-space: nowrap;
          overflow: hidden;
          text-transform: uppercase;
        }
        @media (min-width: 1024px) {
          .skiper29-flush-heading {
            height: 4.35rem;
            padding: 0;
            font-size: 5.5rem;
            line-height: 0.9;
          }
        }
        .skiper29-sitemap-link {
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: clamp(2rem, 3.2vw, 2.5rem);
          line-height: 0.92;
          opacity: 0.22;
          transition: opacity 0.25s ease-in-out;
        }
        .skiper29-sitemap-link:hover {
          opacity: 1;
        }
        @media (max-width: 1024px) {
          .paged-reels-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 560px) {
          .paged-reels-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

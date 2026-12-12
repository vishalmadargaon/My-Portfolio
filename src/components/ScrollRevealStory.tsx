import { useRef, useState } from 'react';
import { motion, MotionValue, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface StoryLine {
  kicker: string;
  headline: string;
  accent: string;
  detail: string;
}

const STORY_LINES: StoryLine[] = [
  {
    kicker: '01 · AGENTIC CORE',
    headline: 'Deploying autonomous AI agents',
    accent: 'Carbon · Argon · ChatGPT Astra',
    detail: 'Orchestrating multi-step tool-calling workflows instead of static wrappers.',
  },
  {
    kicker: '02 · PRODUCTION SCALE',
    headline: 'Powering 239+ daily active users',
    accent: 'MindMatrix · Sub-1s Inference',
    detail: 'Production LLM pipelines & native Kotlin Compose interfaces synced in real time.',
  },
  {
    kicker: '03 · AI-SDR AUTOMATION',
    headline: 'Browser agents wired on localhost',
    accent: 'Yanisa Execution · DeepMind Signal',
    detail: 'Autonomous n8n workflow testing praised by Christopher Brox (Antigravity at DeepMind).',
  },
  {
    kicker: '04 · FULL-STACK SPEED',
    headline: '1,037 contributions shipped this year',
    accent: 'Next.js 16 · TypeScript · Supabase',
    detail: 'End-to-end architecture from relational PostgreSQL schemas to WebGL canvases.',
  },
  {
    kicker: '05 · TACTILE UI/UX',
    headline: 'Interfaces engineered to move with you',
    accent: 'Three.js · Framer Motion · Skiper UI',
    detail: 'Kinetic typography, 3D physics cards, and expressive motion built for craft.',
  },
];

function FocusStoryRow({
  line,
  index,
  total,
  progress,
  isCurrent,
}: {
  line: StoryLine;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isCurrent: boolean;
}) {
  // Flat plateau window so the currently viewed card stays 100% razor-sharp while cards above & below blur out
  const step = 1 / (total - 1);
  const center = index * step;
  const plateau = step * 0.28;
  const spread = step * 0.72;

  const inputRange = [
    Math.max(-0.3, center - spread),
    Math.max(-0.1, center - plateau),
    Math.min(1.1, center + plateau),
    Math.min(1.3, center + spread),
  ];

  const startSharp = index === 0;
  const endSharp = index === total - 1;

  const opacity = useTransform(progress, inputRange, [
    startSharp ? 1 : 0.14,
    1,
    1,
    endSharp ? 1 : 0.14,
  ]);
  const filter = useTransform(progress, inputRange, [
    startSharp ? 'blur(0px)' : 'blur(8px)',
    'blur(0px)',
    'blur(0px)',
    endSharp ? 'blur(0px)' : 'blur(8px)',
  ]);
  const scale = useTransform(progress, inputRange, [
    startSharp ? 1 : 0.96,
    1,
    1,
    endSharp ? 1 : 0.96,
  ]);

  return (
    <motion.div
      className="story-focus-row"
      style={{
        opacity,
        filter,
        scale,
        transformOrigin: 'left center',
        borderRadius: '0.85rem',
        borderLeft: isCurrent ? '3px solid #D9FF3F' : '3px solid rgba(255,255,255,0.08)',
        background: isCurrent ? 'rgba(255, 255, 255, 0.06)' : 'transparent',
        transition: 'border-color 0.25s ease, background-color 0.25s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.65rem',
          marginBottom: '0.2rem',
        }}
      >
        <span className="mono-tag" style={{ fontSize: '9.5px', color: '#D9FF3F' }}>
          {line.kicker}
        </span>
        <span className="mono-tag" style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.55)' }}>
          {line.accent}
        </span>
      </div>

      <h3 className="story-row-title">{line.headline}</h3>

      <p className="story-row-detail">{line.detail}</p>
    </motion.div>
  );
}

/* Sticky Scroll-to-Reveal Spotlight: Only the currently viewed block stays razor-sharp; lines above & below blur out */
export function ScrollRevealStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      STORY_LINES.length - 1,
      Math.max(0, Math.round(latest * (STORY_LINES.length - 1)))
    );
    setActiveIdx(idx);
  });

  return (
    <section
      id="story"
      ref={trackRef}
      style={{
        position: 'relative',
        height: '250vh',
        backgroundColor: '#100E16',
        color: '#FFFFFF',
      }}
    >
      <div
        className="story-sticky-stage"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          overflow: 'hidden',
        }}
      >
        {/* Subtle ambient gradient behind active focus */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(50% 45% at 25% 50%, rgba(45,69,255,0.18), transparent 70%), radial-gradient(45% 40% at 85% 30%, rgba(232,60,132,0.14), transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '72rem',
            width: '100%',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: 'clamp(0.75rem, 2vh, 1.35rem)',
            }}
          >
            <span className="mono-tag" style={{ color: '#D9FF3F', fontSize: '10px' }}>
              ● SCROLL TO REVEAL · FOCUS SPOTLIGHT
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="mono-tag" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '9.5px' }}>
                SCROLL TO FOCUS NEXT
              </span>
              <span
                className="mono-tag"
                style={{
                  padding: '0.24rem 0.55rem',
                  borderRadius: '999px',
                  background: '#D9FF3F',
                  color: '#111111',
                  fontWeight: 600,
                  fontSize: '10px',
                }}
              >
                0{activeIdx + 1} / 0{STORY_LINES.length}
              </span>
            </div>
          </div>

          <div className="story-rows-stack">
            {STORY_LINES.map((line, i) => (
              <FocusStoryRow
                key={line.kicker}
                line={line}
                index={i}
                total={STORY_LINES.length}
                progress={scrollYProgress}
                isCurrent={activeIdx === i}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .story-sticky-stage {
          padding: 5.5rem clamp(1.25rem, 3.5vw, 3.5rem) 1.5rem;
        }
        .story-rows-stack {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .story-focus-row {
          padding: 0.65rem 1.15rem;
        }
        .story-row-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(1.15rem, 2.7vw, 2.25rem);
          line-height: 1.04;
          letter-spacing: -0.02em;
          margin: 0 0 0.2rem;
          color: #FFFFFF;
        }
        .story-row-detail {
          margin: 0;
          font-size: 0.84rem;
          line-height: 1.4;
          color: rgba(255,255,255,0.74);
        }
        @media (max-width: 640px) {
          .story-sticky-stage {
            padding: 5rem 1rem 1rem;
          }
          .story-rows-stack {
            gap: 0.35rem;
          }
          .story-focus-row {
            padding: 0.48rem 0.75rem;
          }
          .story-row-title {
            font-size: 1.05rem;
            line-height: 1.12;
          }
          .story-row-detail {
            font-size: 0.74rem;
            line-height: 1.32;
          }
        }
      `}</style>
    </section>
  );
}

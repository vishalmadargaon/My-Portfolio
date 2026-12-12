import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useVelocity, useSpring } from 'framer-motion';

interface TextRollProps {
  children: string;
  hoverColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

/* Skiper58 Character-Staggered Vertical Text Roll for Navigation & Interactive Labels */
export function TextRoll({
  children,
  hoverColor = '#2D45FF',
  className = '',
  style,
}: TextRollProps) {
  const [hovered, setHovered] = useState(false);
  const chars = children.split('');

  return (
    <span
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        display: 'inline-flex',
        overflow: 'hidden',
        lineHeight: 1.15,
        verticalAlign: 'bottom',
        ...style,
      }}
    >
      {chars.map((char, idx) => {
        const displayChar = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={idx}
            style={{
              position: 'relative',
              display: 'inline-block',
              height: '1.15em',
              overflow: 'hidden',
            }}
          >
            <motion.span
              animate={{ y: hovered ? '-100%' : '0%' }}
              transition={{
                duration: 0.34,
                delay: idx * 0.018,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ display: 'block' }}
            >
              {displayChar}
            </motion.span>
            <motion.span
              aria-hidden="true"
              animate={{ y: hovered ? '-100%' : '0%' }}
              transition={{
                duration: 0.34,
                delay: idx * 0.018,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                display: 'block',
                color: hoverColor,
              }}
            >
              {displayChar}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

interface RollingHeadlineProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
}

/* Per-character Rolling Text Reveal on Scroll Entry (or immediate above-the-fold) */
export function RollingHeadline({
  text,
  className = '',
  style,
  immediate = false,
}: RollingHeadlineProps) {
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span className={className} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.26em', ...style }}>
      {words.map((word, wIdx) => (
        <span key={wIdx} style={{ display: 'inline-flex', overflow: 'hidden' }}>
          {word.split('').map((ch, cIdx) => {
            const delay = (charCounter++ % 28) * 0.018;
            return (
              <motion.span
                key={`${wIdx}-${cIdx}`}
                initial={{ y: '110%', opacity: 0 }}
                animate={immediate ? { y: '0%', opacity: 1 } : undefined}
                whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
                viewport={immediate ? undefined : { once: true, amount: 0.05 }}
                transition={{
                  duration: 0.55,
                  delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ display: 'inline-block' }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/* Continuous Dual-Track Kinetic Rolling Text Strip synced with Scroll */
export function RollingTextMarquee({
  items,
  bg = '#111111',
  fg = '#FFFFFF',
  accent = '#D9FF3F',
}: {
  items: string[];
  bg?: string;
  fg?: string;
  accent?: string;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stripRef,
    offset: ['start end', 'end start'],
  });
  const scrollVel = useVelocity(scrollYProgress);
  const smoothVel = useSpring(scrollVel, { stiffness: 120, damping: 24 });
  const skew = useTransform(smoothVel, [-1, 1], [-8, 8]);
  const xTop = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);
  const xBottom = useTransform(scrollYProgress, [0, 1], ['-24%', '0%']);

  return (
    <div
      ref={stripRef}
      style={{
        background: bg,
        color: fg,
        padding: '1.35rem 0',
        overflow: 'hidden',
        borderTop: `1px solid rgba(255,255,255,0.12)`,
        borderBottom: `1px solid rgba(255,255,255,0.12)`,
      }}
    >
      <motion.div style={{ skewX: skew }}>
        <motion.div
          style={{
            x: xTop,
            display: 'flex',
            gap: '2.5rem',
            whiteSpace: 'nowrap',
            width: 'max-content',
            marginBottom: '0.45rem',
          }}
        >
          {[...items, ...items].map((t, idx) => (
            <span
              key={`top-${idx}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(1.35rem, 2.8vw, 2.35rem)',
                letterSpacing: '-0.02em',
                color: idx % 2 === 1 ? accent : fg,
              }}
            >
              {t} ✦
            </span>
          ))}
        </motion.div>

        <motion.div
          style={{
            x: xBottom,
            display: 'flex',
            gap: '2.5rem',
            whiteSpace: 'nowrap',
            width: 'max-content',
          }}
        >
          {[...items, ...items].reverse().map((t, idx) => (
            <span
              key={`bot-${idx}`}
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 'clamp(1.3rem, 2.6vw, 2.2rem)',
                opacity: 0.72,
                color: idx % 2 === 0 ? accent : fg,
              }}
            >
              {t} —
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

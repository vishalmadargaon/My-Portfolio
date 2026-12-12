import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ArrowRight } from 'lucide-react';
import { PROFILE, SOFT_CYCLE_SWATCHES } from '../data/portfolio';

/* Soft Cycle Iconic Full-Bleed Sunny Yellow Closing Sheet + 5 Interactive Color Swatches */
export function ClosingSheetFooter() {
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const theme = SOFT_CYCLE_SWATCHES[swatchIdx];

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="closing"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
        padding: 'clamp(4.5rem, 9vw, 8rem) clamp(1.25rem, 3.5vw, 3.5rem) 2rem',
        transition: 'background-color 0.45s ease, color 0.45s ease',
      }}
    >
      <div
        style={{
          maxWidth: '64rem',
          margin: '0 auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <span className="mono-tag" style={{ color: theme.muted, marginBottom: '1rem' }}>
          DROP 04 · {PROFILE.location.toUpperCase()} · OPEN TO FULL-TIME &amp; PRODUCT BUILDS
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2.2rem, 6.8vw, 6.2rem)',
            lineHeight: 0.94,
            letterSpacing: '-0.035em',
            margin: '0 0 1.25rem',
          }}
        >
          Ready To Build Something Unreal?
        </motion.h2>

        <p
          style={{
            margin: '0 0 2rem',
            maxWidth: '34rem',
            fontSize: 'clamp(0.98rem, 1.3vw, 1.15rem)',
            lineHeight: 1.55,
            color: theme.muted,
          }}
        >
          Five colorways, full-stack AI + kinetic UI/UX execution, one rule: ship products that
          people remember. Pick a palette or reach out directly.
        </p>

        {/* Soft Cycle 5-Colorway Swatch Switcher */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
            marginBottom: '2.25rem',
          }}
        >
          {SOFT_CYCLE_SWATCHES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSwatchIdx(idx)}
              aria-label={`Select ${s.name} colorway`}
              style={{
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: '999px',
                backgroundColor: s.bg,
                border:
                  swatchIdx === idx
                    ? `3px solid ${theme.ink}`
                    : '2px solid rgba(18, 17, 19, 0.28)',
                transform: swatchIdx === idx ? 'scale(1.16)' : 'scale(1)',
                transition: 'transform 0.25s ease',
                boxShadow: '0 6px 16px rgba(0,0,0,0.14)',
              }}
            />
          ))}
        </div>

        {/* Bold Soft Cycle Action Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.85rem',
            marginBottom: '4rem',
          }}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="mono-tag"
            style={{
              padding: '1rem 1.75rem',
              borderRadius: '0.45rem',
              background: theme.buttonBg,
              color: theme.buttonInk,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
            }}
          >
            EMAIL VISHAL — {theme.name} <ArrowRight size={14} />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="mono-tag"
            style={{
              padding: '1rem 1.4rem',
              borderRadius: '0.45rem',
              border: `1.5px solid ${theme.ink}`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontWeight: 600,
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'COPIED EMAIL' : PROFILE.email}
          </button>
        </div>
      </div>

      {/* Minimal Footer Strip */}
      <div
        className="mono-tag"
        style={{
          borderTop: `1px solid ${theme.muted}`,
          paddingTop: '1.35rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <span>© 2026 VISHAL MADARGAON · {PROFILE.phone}</span>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.35rem' }}>
          <a href="#work">WORK</a>
          <a href="#capabilities">CAPABILITIES</a>
          <a href="#expand">GALLERY</a>
          <a href="#evening">EXPERIENCE</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            LINKEDIN ↗
          </a>
          <a href={PROFILE.kaggle} target="_blank" rel="noreferrer">
            KAGGLE ↗
          </a>
        </div>
      </div>
    </footer>
  );
}

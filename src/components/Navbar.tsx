import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TextRoll } from './RollingText';

const LINKS = [
  { href: '#story', label: 'STORY' },
  { href: '#capabilities', label: 'BOTS' },
  { href: '#work', label: 'WORK' },
  { href: '#expand', label: 'GALLERY' },
  { href: '#skiper29', label: 'SHOWREEL' },
  { href: '#evening', label: 'EXPERIENCE' },
  { href: '#closing', label: 'CONTACT' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 70,
        padding: '0.8rem clamp(0.9rem, 3vw, 2.75rem)',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(250, 246, 238, 0.88)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(18, 17, 19, 0.08)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          width: '100%',
        }}
      >
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '999px',
              background: '#2D45FF',
              display: 'inline-block',
            }}
          />
          <TextRoll
            hoverColor="#E83C84"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.1rem',
              letterSpacing: '-0.02em',
            }}
          >
            VISHAL.
          </TextRoll>
        </a>

        {/* Character-Staggered TextRoll Navigation (Skiper58) */}
        <nav
          className="nav-links-desktop"
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(0.85rem, 1.8vw, 1.65rem)',
          }}
        >
          {LINKS.map((item) => (
            <a key={item.href} href={item.href} className="mono-tag">
              <TextRoll hoverColor="#2D45FF">{item.label}</TextRoll>
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="mono-tag nav-gh-link"
            style={{
              padding: '0.55rem 0.9rem',
              borderRadius: '999px',
              border: '1px solid rgba(18,17,19,0.16)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <TextRoll hoverColor="#2D45FF">GITHUB</TextRoll> <ArrowUpRight size={13} />
          </a>
          <a
            href="#closing"
            className="mono-tag nav-hire-btn"
            style={{
              padding: '0.58rem 1rem',
              borderRadius: '0.4rem',
              background: '#111111',
              color: '#D9FF3F',
              fontWeight: 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <TextRoll hoverColor="#FFFFFF">HIRE VISHAL</TextRoll> →
          </a>
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '0.45rem',
              border: '1px solid rgba(18,17,19,0.16)',
              background: '#FFFFFF',
              color: '#111111',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="nav-mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            style={{
              overflow: 'hidden',
              borderTop: '1px solid rgba(18, 17, 19, 0.08)',
              marginTop: '0.75rem',
              paddingTop: '0.75rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.5rem',
            }}
          >
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="mono-tag"
                style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: '0.45rem',
                  background: 'rgba(18,17,19,0.05)',
                  color: '#111111',
                  fontSize: '10.5px',
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mono-tag"
              style={{
                padding: '0.6rem 0.75rem',
                borderRadius: '0.45rem',
                background: '#111111',
                color: '#D9FF3F',
                fontSize: '10.5px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              GITHUB <ArrowUpRight size={12} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .nav-links-desktop { display: none !important; }
          .nav-mobile-toggle { display: inline-flex !important; }
        }
        @media (max-width: 500px) {
          .nav-gh-link { display: none !important; }
          .nav-hire-btn { padding: 0.52rem 0.72rem !important; font-size: 9.5px !important; }
        }
      `}</style>
    </header>
  );
}

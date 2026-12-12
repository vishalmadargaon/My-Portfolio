import { ArrowUpRight } from 'lucide-react';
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
  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 70,
        padding: '0.85rem clamp(1rem, 3vw, 2.75rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        background: 'rgba(250, 246, 238, 0.84)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(18, 17, 19, 0.08)',
      }}
    >
      <a
        href="#top"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.55rem',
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

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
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
          className="mono-tag"
          style={{
            padding: '0.6rem 1.1rem',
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
      </div>

      <style>{`
        @media (max-width: 960px) {
          .nav-links-desktop { display: none !important; }
        }
        @media (max-width: 500px) {
          .nav-gh-link { display: none !important; }
        }
      `}</style>
    </header>
  );
}

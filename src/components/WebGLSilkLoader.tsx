import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

interface WebGLSilkLoaderProps {
  onDone: () => void;
}

const SILK_VERT = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += sin(p.x * 3.0 + uTime * 2.1) * 0.12 + cos(p.y * 2.5 + uTime * 1.7) * 0.1;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const SILK_FRAG = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    float wave = sin(vUv.x * 7.0 + uTime * 1.5 + sin(vUv.y * 5.0 - uTime)) * 0.5 + 0.5;
    vec3 deepPlum = vec3(0.11, 0.02, 0.13);
    vec3 magenta = vec3(0.76, 0.16, 0.46);
    vec3 gold = vec3(0.96, 0.78, 0.14);
    vec3 col = mix(deepPlum, magenta, smoothstep(0.2, 0.85, wave));
    col += gold * pow(wave, 5.0) * 0.32;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function WebGLSilkLoader({ onDone }: WebGLSilkLoaderProps) {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [tearing, setTearing] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = canvasHostRef.current;
    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;

    if (el) {
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 2.4;

        const uniforms = { uTime: { value: 0 } };
        const geo = new THREE.PlaneGeometry(6, 4, 48, 48);
        const mat = new THREE.ShaderMaterial({
          vertexShader: SILK_VERT,
          fragmentShader: SILK_FRAG,
          uniforms,
        });
        scene.add(new THREE.Mesh(geo, mat));

        const clock = new THREE.Clock();
        const tick = () => {
          uniforms.uTime.value = clock.getElapsedTime();
          renderer?.render(scene, camera);
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      } catch {
        // Fallback solid CSS gradient handled by container
      }
    }

    const start = performance.now();
    const duration = 950;
    let progressRaf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        progressRaf = requestAnimationFrame(step);
      } else {
        setTearing(true);
        setTimeout(() => {
          setGone(true);
          onDone();
        }, 720);
      }
    };
    progressRaf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(progressRaf);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === el) el?.removeChild(renderer.domElement);
      }
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {!gone && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            pointerEvents: tearing ? 'none' : 'auto',
            overflow: 'hidden',
          }}
        >
          {/* Left silk curtain half */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: tearing ? '-102%' : '0%' }}
            transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: '50.5%',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #240826, #8f1d56)',
            }}
          >
            <div ref={canvasHostRef} style={{ position: 'absolute', inset: 0, width: '200%' }} />
          </motion.div>

          {/* Right silk curtain half */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: tearing ? '102%' : '0%' }}
            transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '50.5%',
              background: 'linear-gradient(225deg, #240826, #6d1646 60%, #160418)',
              borderLeft: '1px solid rgba(255,255,255,0.14)',
            }}
          />

          {/* Center label & counter */}
          <motion.div
            animate={{ opacity: tearing ? 0 : 1, scale: tearing ? 1.06 : 1 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF8F2',
              pointerEvents: 'none',
            }}
          >
            <span className="mono-tag" style={{ color: '#D9FF3F', marginBottom: '0.75rem' }}>
              VISHAL MADARGAON · AI DEVELOPER
            </span>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.5rem, 10vw, 7rem)',
                fontWeight: 800,
                lineHeight: 0.9,
              }}
            >
              {String(pct).padStart(2, '0')}%
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

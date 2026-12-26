import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export type NeuralMode = 'calm' | 'focus' | 'rest';

interface NeuralModeItem {
  id: NeuralMode;
  label: string;
  rhythm: string;
}

interface NeuralCanvasProps {
  title: string;
  hint: string;
  pauseLabel: string;
  resumeLabel: string;
  modes: NeuralModeItem[];
}

const MODE_PARAMS: Record<
  NeuralMode,
  {
    speed: number;
    pulseRate: number;
    ribbonHex: number;
    accentHex: number;
    spread: number;
  }
> = {
  calm: {
    speed: 0.24,
    pulseRate: 0.62,
    ribbonHex: 0xc6974b,
    accentHex: 0x6ea6d6,
    spread: 0.42,
  },
  focus: {
    speed: 0.36,
    pulseRate: 0.95,
    ribbonHex: 0x89bce8,
    accentHex: 0xd9b066,
    spread: 0.24,
  },
  rest: {
    speed: 0.14,
    pulseRate: 0.38,
    ribbonHex: 0xd4a95d,
    accentHex: 0x4e799e,
    spread: 0.54,
  },
};

export default function NeuralCanvas({
  title,
  hint,
  pauseLabel,
  resumeLabel,
  modes,
}: NeuralCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<NeuralMode>('calm');
  const pausedRef = useRef(false);

  const [activeMode, setActiveMode] = useState<NeuralMode>('calm');
  const [isPaused, setIsPaused] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsPaused(true);
      pausedRef.current = true;
    }

    let disposed = false;
    let rafId = 0;
    let cleanupThree: (() => void) | undefined;

    const boot = async () => {
      try {
        const THREE = await import('three');
        if (disposed || !container) return;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        renderer.setPixelRatio(dpr);
        renderer.setSize(container.clientWidth || 560, container.clientHeight || 420);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;

        container.innerHTML = '';
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.setAttribute('aria-hidden', 'true');
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
          38,
          (container.clientWidth || 560) / (container.clientHeight || 420),
          0.1,
          100
        );
        camera.position.set(0, 0.2, 7.6);

        const root = new THREE.Group();
        scene.add(root);

        // Helper for 3D sculptural Bernoulli lemniscate (echoing Dr. Jasurbek's infinity brass emblem & neural hemispheres)
        const lemniscatePoint = (t: number, scale: number, zTwist: number) => {
          const denom = 1 + Math.sin(t) * Math.sin(t);
          const x = (scale * Math.cos(t)) / denom;
          const y = (scale * Math.sin(t) * Math.cos(t)) / denom;
          const z = Math.sin(t * 2) * zTwist;
          return new THREE.Vector3(x, y, z);
        };

        // 3 fine harmonic neural pathways
        const ribbonConfigs = [
          { scale: 2.85, twist: 0.65, offset: 0, opacity: 0.72, color: 0xc6974b },
          { scale: 2.65, twist: -0.58, offset: 0.22, opacity: 0.42, color: 0x7cb0dc },
          { scale: 3.05, twist: 0.42, offset: -0.18, opacity: 0.28, color: 0xe6cfa2 },
        ];

        const ribbons: Array<{ line: import('three').Line; mat: import('three').LineBasicMaterial }> = [];

        ribbonConfigs.forEach((cfg) => {
          const pts: import('three').Vector3[] = [];
          const segments = 220;
          for (let i = 0; i <= segments; i++) {
            const t = (i / segments) * Math.PI * 2;
            const p = lemniscatePoint(t, cfg.scale, cfg.twist);
            p.y += Math.sin(t * 3 + cfg.offset) * 0.14;
            pts.push(p);
          }
          const geom = new THREE.BufferGeometry().setFromPoints(pts);
          const mat = new THREE.LineBasicMaterial({
            color: cfg.color,
            transparent: true,
            opacity: cfg.opacity,
          });
          const line = new THREE.Line(geom, mat);
          root.add(line);
          ribbons.push({ line, mat });
        });

        // Synaptic particle field distributed harmoniously along the dual-lobe infinity manifold
        const particleCount = 1250;
        const positions = new Float32Array(particleCount * 3);
        const basePositions = new Float32Array(particleCount * 3);
        const phases = new Float32Array(particleCount);
        const colors = new Float32Array(particleCount * 3);

        const goldColor = new THREE.Color(0xd5a95e);
        const skyColor = new THREE.Color(0x7fb4e0);
        const pearlColor = new THREE.Color(0xf2efe8);

        for (let i = 0; i < particleCount; i++) {
          const t = (i / particleCount) * Math.PI * 2;
          const p = lemniscatePoint(t, 2.8, 0.62);

          // Deterministic organic scatter around the ribbon
          const angle = i * 2.3999632;
          const radius = 0.08 + ((i * 73) % 100) / 100 * 0.56;
          const ox = Math.cos(angle) * radius;
          const oy = Math.sin(angle) * radius * 0.85;
          const oz = Math.sin(angle * 1.7 + t) * radius;

          basePositions[i * 3] = p.x + ox;
          basePositions[i * 3 + 1] = p.y + oy;
          basePositions[i * 3 + 2] = p.z + oz;

          positions[i * 3] = basePositions[i * 3];
          positions[i * 3 + 1] = basePositions[i * 3 + 1];
          positions[i * 3 + 2] = basePositions[i * 3 + 2];

          phases[i] = t * 2 + (i % 19) * 0.35;

          const mixRatio = (Math.sin(t) + 1) * 0.5;
          const c = new THREE.Color().lerpColors(goldColor, skyColor, mixRatio);
          if (i % 9 === 0) c.lerp(pearlColor, 0.55);

          colors[i * 3] = c.r;
          colors[i * 3 + 1] = c.g;
          colors[i * 3 + 2] = c.b;
        }

        const particleGeom = new THREE.BufferGeometry();
        particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particleGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // Soft circular radial texture generated in memory (zero network fetch)
        const dotCanvas = document.createElement('canvas');
        dotCanvas.width = 64;
        dotCanvas.height = 64;
        const ctx = dotCanvas.getContext('2d');
        if (ctx) {
          const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
          grad.addColorStop(0, 'rgba(255,255,255,1)');
          grad.addColorStop(0.35, 'rgba(255,255,255,0.75)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 64, 64);
        }
        const dotTexture = new THREE.CanvasTexture(dotCanvas);

        const particleMat = new THREE.PointsMaterial({
          size: 0.095,
          map: dotTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        const points = new THREE.Points(particleGeom, particleMat);
        root.add(points);

        // Subtle equilibrium center ring
        const haloGeom = new THREE.RingGeometry(0.16, 0.195, 64);
        const haloMat = new THREE.MeshBasicMaterial({
          color: 0xd4a95d,
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
        });
        const halo = new THREE.Mesh(haloGeom, haloMat);
        root.add(halo);

        // Pointer interaction with gentle smoothing
        const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
        const onPointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55;
          pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
        };
        const onPointerLeave = () => {
          pointer.targetX = 0;
          pointer.targetY = 0;
        };
        container.addEventListener('pointermove', onPointerMove, { passive: true });
        container.addEventListener('pointerleave', onPointerLeave, { passive: true });

        // Pause rendering automatically when off-screen or tab hidden
        let inView = true;
        const observer = new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        observer.observe(container);

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || 560;
          const h = container.clientHeight || 420;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        const resizeObserver = new ResizeObserver(onResize);
        resizeObserver.observe(container);

        const targetRibbonColor = new THREE.Color();
        const targetAccentColor = new THREE.Color();

        let simTime = 0;
        let lastFrame = performance.now();

        const renderFrame = (now: number) => {
          rafId = requestAnimationFrame(renderFrame);
          const delta = Math.min(0.05, (now - lastFrame) / 1000);
          lastFrame = now;

          if (!inView || document.hidden) return;

          const params = MODE_PARAMS[modeRef.current];
          if (!pausedRef.current) {
            simTime += delta * params.speed;
          }

          pointer.x += (pointer.targetX - pointer.x) * 0.06;
          pointer.y += (pointer.targetY - pointer.y) * 0.06;

          const breath = 1 + Math.sin(simTime * Math.PI * params.pulseRate) * 0.055;
          root.scale.setScalar(breath);
          root.rotation.y = Math.sin(simTime * 0.7) * 0.28 + pointer.x;
          root.rotation.x = Math.cos(simTime * 0.45) * 0.12 - pointer.y;

          // Smooth color harmony transition between modes
          targetRibbonColor.setHex(params.ribbonHex);
          targetAccentColor.setHex(params.accentHex);
          ribbons[0].mat.color.lerp(targetRibbonColor, 0.05);
          ribbons[1].mat.color.lerp(targetAccentColor, 0.05);

          // Gentle synaptic flow along manifold
          if (!pausedRef.current) {
            const posAttr = particleGeom.getAttribute('position') as import('three').BufferAttribute;
            const arr = posAttr.array as Float32Array;
            for (let i = 0; i < particleCount; i++) {
              const p = phases[i] + simTime * 2.1;
              const amp = 0.045 * params.spread;
              arr[i * 3] = basePositions[i * 3] + Math.sin(p) * amp;
              arr[i * 3 + 1] = basePositions[i * 3 + 1] + Math.cos(p * 0.85) * amp;
              arr[i * 3 + 2] = basePositions[i * 3 + 2] + Math.sin(p * 0.65) * amp;
            }
            posAttr.needsUpdate = true;
          }

          halo.scale.setScalar(0.92 + Math.sin(simTime * Math.PI * params.pulseRate) * 0.2);
          renderer.render(scene, camera);
        };

        // Always render an initial crisp frame even when paused / reduced motion
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(renderFrame);

        cleanupThree = () => {
          cancelAnimationFrame(rafId);
          observer.disconnect();
          resizeObserver.disconnect();
          container.removeEventListener('pointermove', onPointerMove);
          container.removeEventListener('pointerleave', onPointerLeave);
          particleGeom.dispose();
          particleMat.dispose();
          dotTexture.dispose();
          haloGeom.dispose();
          haloMat.dispose();
          ribbons.forEach(({ line, mat }) => {
            line.geometry.dispose();
            mat.dispose();
          });
          renderer.dispose();
        };
      } catch {
        if (!disposed) setWebglReady(false);
      }
    };

    boot();

    return () => {
      disposed = true;
      cleanupThree?.();
    };
  }, []);

  const currentModeObj = modes.find((m) => m.id === activeMode) ?? modes[0];

  return (
    <div className="relative flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0B1524]/85 p-5 sm:p-7 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.65)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-sm font-semibold text-[#F7F6F2]">{title}</p>
          <p className="mt-0.5 font-mono text-xs text-[#A9BCD1]">{currentModeObj.rhythm}</p>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/18 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-[#F7F6F2] transition hover:border-[#C6974B]/70 hover:bg-white/12"
        >
          {isPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{isPaused ? resumeLabel : pauseLabel}</span>
        </button>
      </div>

      {/* Interactive Three.js WebGL Stage with SVG geometric fallback */}
      <div className="relative my-3 h-[280px] w-full sm:h-[340px] lg:h-[380px]">
        {webglReady ? (
          <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg viewBox="0 0 360 180" className="h-44 w-full max-w-sm" aria-hidden="true">
              <path
                d="M95 130C55 130 30 110 30 90C30 70 55 50 95 50C138 50 160 72 180 90C200 108 222 130 265 130C305 130 330 110 330 90C330 70 305 50 265 50C222 50 200 72 180 90C160 108 138 130 95 130Z"
                fill="none"
                stroke="#C6974B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M95 122C62 122 40 106 40 90C40 74 62 58 95 58C134 58 158 76 180 90C202 104 226 122 265 122C298 122 320 106 320 90C320 74 298 58 265 58C226 58 202 76 180 90C158 104 134 122 95 122Z"
                fill="none"
                stroke="#7CB0DC"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="180" cy="90" r="6" fill="#F7F6F2" />
            </svg>
          </div>
        )}
      </div>

      {/* Mode Selector */}
      <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#A9BCD1]">{hint}</p>
        <div role="group" aria-label={title} className="flex flex-wrap gap-2">
          {modes.map((m) => {
            const active = m.id === activeMode;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveMode(m.id)}
                className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#C6974B] text-[#0E1A2B]'
                    : 'border border-white/16 bg-white/4 text-[#D9E3EE] hover:border-white/35 hover:bg-white/10'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

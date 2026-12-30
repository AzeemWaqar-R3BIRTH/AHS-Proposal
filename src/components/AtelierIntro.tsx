import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { AhsLogo, RexMediaLogo } from './SeamlessLogos';
import { atelierAudio } from '../utils/atelierAudio';
import { assetUrl } from '../utils/assetUrl';

interface AtelierIntroProps {
  onComplete: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createMonogramTexture(): THREE.Texture {
  const loader = new THREE.TextureLoader();
  const tex = loader.load(assetUrl('assets/logos/ahs-light.png'));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function AtelierIntro({ onComplete }: AtelierIntroProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const fadeOverlayRef = useRef<HTMLDivElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const enteringRef = useRef(false);
  const enterStartMsRef = useRef<number | null>(null);
  const enterProgressRef = useRef(0);
  const webglFallbackRef = useRef(false);

  const triggerEntrance = useCallback(() => {
    if (enteringRef.current) return;
    enteringRef.current = true;
    enterStartMsRef.current = performance.now();
    setIsEntering(true);
    atelierAudio.playAtelierReveal();

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced || webglFallbackRef.current) {
      if (fadeOverlayRef.current) {
        fadeOverlayRef.current.style.opacity = '1';
      }
      window.setTimeout(() => onCompleteRef.current(), 380);
    }
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerEntrance();
      } else if (e.key === 'Escape') {
        onCompleteRef.current();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [triggerEntrance]);

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        webglFallbackRef.current = true;
        setWebglFallback(true);
        setPreloaderDone(true);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      webglFallbackRef.current = true;
      setWebglFallback(true);
      setPreloaderDone(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = false;

    const canvasEl = renderer.domElement;
    canvasEl.style.display = 'block';
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    canvasEl.style.willChange = 'transform';
    container.innerHTML = '';
    container.appendChild(canvasEl);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      webglFallbackRef.current = true;
      setWebglFallback(true);
      setPreloaderDone(true);
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#141413');
    scene.fog = new THREE.FogExp2('#141413', 0.065);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.18, 6.2);
    camera.lookAt(0, 0.15, 0);

    // Warm satin key & rim lighting for brushed brass sheen
    scene.add(new THREE.AmbientLight('#f5efe3', 0.55));
    const keyLight = new THREE.DirectionalLight('#ffecd2', 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#c5a572', 1.9);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight('#dfc495', 3.2, 12);
    fillLight.position.set(0, 1.5, 3.2);
    scene.add(fillLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const brassMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#c8a873',
        metalness: 0.92,
        roughness: 0.22,
      }),
    );

    const brassSoftMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#8f7245',
        metalness: 0.85,
        roughness: 0.34,
      }),
    );

    const plaqueMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#1b1a18',
        metalness: 0.2,
        roughness: 0.65,
      }),
    );

    // Centerpiece: Bespoke Brass Astrolabe & Obsidian Crest Medallion
    const centerpiece = new THREE.Group();
    centerpiece.position.set(0, 0.28, 0);
    scene.add(centerpiece);

    const outerRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.72, 0.016, 16, 128)),
      brassMat,
    );
    centerpiece.add(outerRing);

    const middleRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.42, 0.01, 14, 112)),
      brassSoftMat,
    );
    middleRing.rotation.x = 0.28;
    middleRing.rotation.y = -0.35;
    centerpiece.add(middleRing);

    const innerRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.16, 0.014, 14, 96)),
      brassMat,
    );
    innerRing.rotation.x = -0.2;
    innerRing.rotation.y = 0.42;
    centerpiece.add(innerRing);

    // Subtle brass compass ticks on outer ring
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.012, 0.14, 0.012));
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI * 2) / 12;
      const tick = new THREE.Mesh(tickGeo, i % 3 === 0 ? brassMat : brassSoftMat);
      tick.position.set(Math.sin(angle) * 1.72, Math.cos(angle) * 1.72, 0);
      tick.rotation.z = -angle;
      outerRing.add(tick);
    }

    // Floating obsidian medallion carrying the real AHS logo
    const disc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.94, 0.94, 0.08, 64)),
      plaqueMat,
    );
    disc.rotation.x = Math.PI / 2;
    centerpiece.add(disc);

    const discRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.94, 0.018, 12, 96)),
      brassMat,
    );
    centerpiece.add(discRim);

    const monogramTex = createMonogramTexture();
    const logoMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: monogramTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    const logoPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.22, 1.22)),
      logoMat,
    );
    logoPlane.position.z = 0.055;
    centerpiece.add(logoPlane);

    // Subtle ambient gold dust points
    const starCount = 72;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const radius = 2.4 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4.5;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * radius - 1.2;
    }
    const dustGeo = trackGeo(new THREE.BufferGeometry());
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustMat = trackMat(
      new THREE.PointsMaterial({
        color: '#c5a572',
        size: 0.032,
        transparent: true,
        opacity: 0.45,
      }),
    );
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Subtle architectural floor line reflection
    const floorLine = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(18, 0.008)),
      brassSoftMat,
    );
    floorLine.position.set(0, -1.78, -0.4);
    scene.add(floorLine);

    renderer.compile(scene, camera);
    renderer.render(scene, camera);
    window.setTimeout(() => setPreloaderDone(true), 200);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let prevMs = startMs;

    const tick = (nowMs: number) => {
      if (disposed || !renderer) return;
      const delta = Math.min(Math.max((nowMs - prevMs) / 1000, 0.001), 0.05);
      prevMs = nowMs;
      const elapsed = (nowMs - startMs) / 1000;

      if (!prefersReduced) {
        const lerp = 1 - Math.exp(-4.5 * delta);
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * lerp;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * lerp;

        outerRing.rotation.z = elapsed * 0.08;
        middleRing.rotation.y = -0.35 + elapsed * 0.24;
        middleRing.rotation.x = 0.28 + Math.sin(elapsed * 0.4) * 0.14;
        innerRing.rotation.y = 0.42 - elapsed * 0.32;
        innerRing.rotation.x = -0.2 + Math.cos(elapsed * 0.38) * 0.16;
        dust.rotation.y = elapsed * 0.04;

        centerpiece.rotation.y = pointerCurrent.x * 0.18;
        centerpiece.rotation.x = -pointerCurrent.y * 0.1;
      }

      if (enteringRef.current) {
        const enterOrigin = enterStartMsRef.current ?? nowMs;
        enterProgressRef.current = Math.min(1, (nowMs - enterOrigin) / 1250);
        const t = enterProgressRef.current;
        const eased = easeInOutCubic(t);

        const expand = 1 + eased * 1.15;
        outerRing.scale.setScalar(expand);
        middleRing.scale.setScalar(1 + eased * 0.85);
        innerRing.scale.setScalar(1 + eased * 0.55);
        camera.position.z = 6.2 - eased * 3.85;
        camera.lookAt(0, 0.28, 0);

        if (fadeOverlayRef.current) {
          const fadeT = Math.max(0, (t - 0.5) / 0.5);
          fadeOverlayRef.current.style.opacity = String(fadeT * fadeT);
        }

        if (t >= 1) {
          disposed = true;
          onCompleteRef.current();
          return;
        }
      } else {
        camera.position.x = pointerCurrent.x * 0.22;
        camera.position.y = 0.18 - pointerCurrent.y * 0.12;
        camera.lookAt(0, 0.24, 0);
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      monogramTex.dispose();
      renderer?.dispose();
    };
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    atelierAudio.setEnabled(next);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141413] text-[#F5F4F1] overflow-hidden"
      data-testid="atelier-intro"
    >
      {/* Preloader Curtain */}
      <div
        className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#141413] transition-opacity duration-500 pointer-events-none ${
          preloaderDone ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <AhsLogo surface="dark" className="h-16 w-auto mb-5" />
        <p className="text-xs tracking-[0.26em] uppercase text-[#C5A572]">
          House of Bespoke · Karachi
        </p>
      </div>

      {/* Seamless Chalk Fade Curtain */}
      <div
        ref={fadeOverlayRef}
        style={{ opacity: 0, willChange: 'opacity' }}
        className="absolute inset-0 z-40 bg-[#F5F4F1] pointer-events-none"
        aria-hidden="true"
      />

      {/* WebGL Canvas */}
      <div
        ref={canvasMountRef}
        onClick={triggerEntrance}
        className="absolute inset-0 w-full h-full cursor-pointer"
        aria-hidden="true"
      />

      {/* Architectural Fallback */}
      {webglFallback && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-[#141413]"
          aria-hidden="true"
        >
          <div className="border border-[#C5A572]/35 px-14 py-12 text-center">
            <AhsLogo surface="dark" className="h-20 w-auto mx-auto" />
          </div>
        </div>
      )}

      {/* Top HUD */}
      <div className="relative z-20 flex items-center justify-between px-6 sm:px-12 py-7">
        <AhsLogo surface="dark" className="h-10 sm:h-12 w-auto" />

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute atelier sound' : 'Enable atelier sound'}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F5F4F1]/85 bg-[#1E1D1B]/90 border border-[#F5F4F1]/15 hover:border-[#C5A572] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 text-[#C5A572]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#F5F4F1]/60" />
            )}
            <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={onComplete}
            className="px-4 py-2 text-xs font-medium text-[#F5F4F1]/85 bg-[#1E1D1B]/90 border border-[#F5F4F1]/15 hover:border-[#F5F4F1]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Bottom Invitation Overlay */}
      <div
        className={`absolute bottom-0 inset-x-0 z-20 px-6 sm:px-12 pt-16 pb-8 sm:pb-10 bg-gradient-to-t from-[#141413] via-[#141413]/85 to-transparent transition-opacity duration-500 pointer-events-none ${
          isEntering ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C5A572] mb-2">
              Growth Proposal · DHA Phase 8, Karachi
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F5F4F1] headline-balance">
              AHS House of Bespoke
            </h1>
            <div className="mt-3 flex items-center gap-3 text-xs text-[#F5F4F1]/65">
              <span>Prepared by</span>
              <RexMediaLogo surface="dark" className="h-4 w-auto" />
            </div>
          </div>

          <div className="pointer-events-auto">
            <button
              type="button"
              onClick={triggerEntrance}
              disabled={isEntering}
              className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium bg-[#C5A572] text-[#141413] hover:bg-[#d4b686] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
            >
              <span>Enter Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

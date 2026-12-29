import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { AhsLogo, RexMediaLogo } from './SeamlessLogos';
import { atelierAudio } from '../utils/atelierAudio';
import { assetUrl } from '../utils/assetUrl';

interface AtelierIntroProps {
  onComplete: () => void;
}

function createWoolWeaveTexture(): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  cCtx.fillStyle = '#20201E';
  cCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const diag = ((x + y) % 8 === 0) ? 14 : -6;
      const base = 33 + diag + ((x * 7 + y * 13) % 7);
      cCtx.fillStyle = `rgb(${base}, ${base}, ${Math.max(24, base - 2)})`;
      cCtx.fillRect(x, y, 2, 2);
    }
  }

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const shade = ((x + y) % 6 === 0) ? 165 : 108;
      bCtx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
      bCtx.fillRect(x, y, 2, 2);
    }
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.repeat.set(4, 4);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 4);

  return { colorMap, bumpMap };
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    8,
    size / 2,
    size / 2,
    size / 2,
  );
  grad.addColorStop(0, 'rgba(0,0,0,0.68)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function AtelierIntro({ onComplete }: AtelierIntroProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const enteringRef = useRef(false);
  const enterProgressRef = useRef(0);

  const triggerEntrance = () => {
    if (enteringRef.current) return;
    enteringRef.current = true;
    setIsEntering(true);
    atelierAudio.playAtelierReveal();

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced || webglFallback) {
      window.setTimeout(() => onCompleteRef.current(), 350);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloaderDone(true), 650);
    return () => window.clearTimeout(timer);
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
  });

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let isSoftwareGl = false;

    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) {
        setWebglFallback(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        gpu,
      );

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvasEl = renderer.domElement;
    canvasEl.style.display = 'block';
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvasEl);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#141413');
    scene.fog = new THREE.FogExp2('#141413', 0.085);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 45);
    camera.position.set(0, 1.48, 4.65);
    camera.lookAt(0, 1.32, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Atelier Lighting
    const hemiLight = new THREE.HemisphereLight('#d6dbe5', '#2a241d', 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#ffe4c4', 2.4);
    keyLight.position.set(3.2, 4.5, 3.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -3;
      keyLight.shadow.camera.right = 3;
      keyLight.shadow.camera.top = 3.5;
      keyLight.shadow.camera.bottom = -1.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#c5a572', 1.45);
    rimLight.position.set(-3.0, 3.0, -2.5);
    scene.add(rimLight);

    // Textures & Shared Materials
    const { colorMap: woolColor, bumpMap: woolBump } = createWoolWeaveTexture();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    woolColor.anisotropy = maxAniso;
    woolBump.anisotropy = maxAniso;

    const shadowDiscTex = createContactShadowTexture();

    const woolMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: woolColor,
      bumpMap: woolBump,
      bumpScale: 0.015,
      roughness: 0.82,
      metalness: 0.04,
    });

    const liningSilkMat = new THREE.MeshStandardMaterial({
      color: '#2c2924',
      roughness: 0.36,
      metalness: 0.14,
    });

    const walnutMat = new THREE.MeshStandardMaterial({
      color: '#2c1f16',
      roughness: 0.48,
      metalness: 0.05,
    });

    const brassMat = new THREE.MeshPhysicalMaterial({
      color: '#c5a572',
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.75,
    });

    const chalkThreadMat = new THREE.MeshStandardMaterial({
      color: '#f5f4f1',
      roughness: 0.55,
      metalness: 0.05,
    });

    // Atelier Limestone Plinth Floor
    const floorGeo = new THREE.CircleGeometry(9, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#191817',
      roughness: 0.86,
      metalness: 0.04,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0;
    floorMesh.receiveShadow = !isSoftwareGl;
    scene.add(floorMesh);

    const contactGeo = new THREE.CircleGeometry(1.15, 32);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowDiscTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const contactMesh = new THREE.Mesh(contactGeo, contactMat);
    contactMesh.rotation.x = -Math.PI / 2;
    contactMesh.position.y = 0.015;
    scene.add(contactMesh);

    // Composite 10-Part Procedural Bespoke Dress-Form & Tailored Jacket Group
    const mannequinGroup = new THREE.Group();
    mannequinGroup.position.set(0, 0, 0);
    scene.add(mannequinGroup);

    // 1. Turned Tripod Pedestal Base
    const baseHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.14, 0.12, 24),
      walnutMat,
    );
    baseHub.position.y = 0.14;
    baseHub.castShadow = !isSoftwareGl;
    mannequinGroup.add(baseHub);

    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3;
      const legCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.14, 0),
        new THREE.Vector3(Math.cos(angle) * 0.28, 0.08, Math.sin(angle) * 0.28),
        new THREE.Vector3(Math.cos(angle) * 0.48, 0.02, Math.sin(angle) * 0.48),
      ]);
      const legMesh = new THREE.Mesh(
        new THREE.TubeGeometry(legCurve, 12, 0.028, 10, false),
        walnutMat,
      );
      legMesh.castShadow = !isSoftwareGl;
      mannequinGroup.add(legMesh);

      const footCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.032, 0.03, 12),
        brassMat,
      );
      footCap.position.set(
        Math.cos(angle) * 0.48,
        0.015,
        Math.sin(angle) * 0.48,
      );
      mannequinGroup.add(footCap);
    }

    // 2. Brushed Brass Stanchion Pole & Adjustment Collar
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 1.05, 16),
      brassMat,
    );
    pole.position.y = 0.68;
    pole.castShadow = !isSoftwareGl;
    mannequinGroup.add(pole);

    const collarRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 0.014, 12, 24),
      brassMat,
    );
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.y = 0.88;
    mannequinGroup.add(collarRing);

    // 3. Sculpted Linen/Wool Tailored Torso (LatheGeometry)
    const torsoPoints = [
      new THREE.Vector2(0.01, 0.92),
      new THREE.Vector2(0.24, 0.95),
      new THREE.Vector2(0.23, 1.15),
      new THREE.Vector2(0.21, 1.28), // Tapered waist
      new THREE.Vector2(0.27, 1.52), // Ribcage
      new THREE.Vector2(0.31, 1.74), // Broad chest/shoulder base
      new THREE.Vector2(0.21, 1.88), // Shoulder slope
      new THREE.Vector2(0.09, 1.94), // Neck base
      new THREE.Vector2(0.085, 2.02),
      new THREE.Vector2(0.01, 2.03),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPoints, 32);
    torsoGeo.scale(1.16, 1.0, 0.72);
    torsoGeo.computeVertexNormals();
    const torsoMesh = new THREE.Mesh(torsoGeo, woolMat);
    torsoMesh.castShadow = !isSoftwareGl;
    torsoMesh.receiveShadow = !isSoftwareGl;
    mannequinGroup.add(torsoMesh);

    // 4. Sculpted Shoulder Pads & Sleeve Caps
    const shoulderGeo = new THREE.CapsuleGeometry(0.085, 0.14, 8, 16);
    [-1, 1].forEach((side) => {
      const cap = new THREE.Mesh(shoulderGeo, woolMat);
      cap.position.set(side * 0.34, 1.74, 0);
      cap.rotation.z = side * 0.38;
      cap.castShadow = !isSoftwareGl;
      mannequinGroup.add(cap);
    });

    // 5. Structured Peak Lapels (ExtrudeGeometry with Bevel)
    const lapelShape = new THREE.Shape();
    lapelShape.moveTo(0, 0);
    lapelShape.lineTo(0.11, 0.18);
    lapelShape.lineTo(0.14, 0.42);
    lapelShape.lineTo(0.06, 0.52);
    lapelShape.lineTo(0.09, 0.56);
    lapelShape.lineTo(0.01, 0.62);
    lapelShape.lineTo(-0.01, 0.25);
    lapelShape.closePath();

    const lapelGeo = new THREE.ExtrudeGeometry(lapelShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
    });

    [-1, 1].forEach((side) => {
      const lapel = new THREE.Mesh(lapelGeo, liningSilkMat);
      lapel.position.set(side * 0.02, 1.28, 0.215);
      lapel.scale.x = side;
      lapel.rotation.y = side * -0.18;
      lapel.rotation.x = -0.06;
      mannequinGroup.add(lapel);
    });

    // 6. Brass Tailored Jacket Buttons & Breast Pocket Square
    [1.34, 1.21].forEach((btnY) => {
      const button = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.008, 16),
        brassMat,
      );
      button.rotation.x = Math.PI / 2;
      button.position.set(0, btnY, 0.215);
      mannequinGroup.add(button);
    });

    const pocketSquare = new THREE.Mesh(
      new THREE.ConeGeometry(0.036, 0.07, 4),
      chalkThreadMat,
    );
    pocketSquare.position.set(-0.14, 1.62, 0.215);
    pocketSquare.rotation.z = 0.22;
    pocketSquare.rotation.x = 0.15;
    mannequinGroup.add(pocketSquare);

    // 7. Hand-Basting Chalk Stitch Curve Across Lapel & Shoulder
    const stitchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.02, 1.32, 0.242),
      new THREE.Vector3(-0.12, 1.56, 0.238),
      new THREE.Vector3(-0.19, 1.78, 0.16),
      new THREE.Vector3(-0.34, 1.79, 0.01),
    ]);
    const stitchMesh = new THREE.Mesh(
      new THREE.TubeGeometry(stitchCurve, 28, 0.0045, 8, false),
      chalkThreadMat,
    );
    mannequinGroup.add(stitchMesh);

    // 8. Turned Walnut & Brass Neck Finial
    const neckCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.1, 0.04, 24),
      brassMat,
    );
    neckCollar.position.y = 2.04;
    mannequinGroup.add(neckCollar);

    const finial = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 20, 16),
      walnutMat,
    );
    finial.scale.y = 1.35;
    finial.position.y = 2.13;
    finial.castShadow = !isSoftwareGl;
    mannequinGroup.add(finial);

    // 9. Orbiting Brass Measuring Ring & Thread Spool around lower waist/pedestal
    const orbitGroup = new THREE.Group();
    orbitGroup.position.y = 1.04;
    scene.add(orbitGroup);

    const measureRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.0055, 10, 64),
      brassMat,
    );
    measureRing.rotation.x = Math.PI / 2 - 0.24;
    measureRing.rotation.z = 0.22;
    orbitGroup.add(measureRing);

    const spoolGroup = new THREE.Group();
    spoolGroup.position.set(0.92, 0.18, 0.08);
    const spoolCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.1, 16),
      chalkThreadMat,
    );
    const spoolTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.014, 16),
      walnutMat,
    );
    spoolTop.position.y = 0.055;
    const spoolBottom = spoolTop.clone();
    spoolBottom.position.y = -0.055;
    spoolGroup.add(spoolCore, spoolTop, spoolBottom);
    orbitGroup.add(spoolGroup);

    // 10. Parting Smoked-Oak Atelier Boutique Doors with Brass Trim
    const panelGeo = new THREE.BoxGeometry(2.4, 5.4, 0.12);
    const trimGeo = new THREE.BoxGeometry(0.035, 5.4, 0.14);
    const leftDrape = new THREE.Group();
    const leftDoor = new THREE.Mesh(panelGeo, walnutMat);
    const leftTrim = new THREE.Mesh(trimGeo, brassMat);
    leftTrim.position.x = 1.2;
    leftDrape.add(leftDoor, leftTrim);
    leftDrape.position.set(-2.95, 1.8, 1.55);

    const rightDrape = new THREE.Group();
    const rightDoor = new THREE.Mesh(panelGeo, walnutMat);
    const rightTrim = new THREE.Mesh(trimGeo, brassMat);
    rightTrim.position.x = -1.2;
    rightDrape.add(rightDoor, rightTrim);
    rightDrape.position.set(2.95, 1.8, 1.55);
    scene.add(leftDrape, rightDrape);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state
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
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with Software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let prevMs = startMs;

    function afterDraw(cb: () => void) {
      if (disposed || !renderer) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed || !renderer) return;
      const nowMs = performance.now();
      const delta = Math.min((nowMs - prevMs) / 1000, 0.1);
      prevMs = nowMs;
      const elapsed = (nowMs - startMs) / 1000;

      if (!prefersReduced) {
        pointerCurrent.x = THREE.MathUtils.damp(
          pointerCurrent.x,
          pointerTarget.x,
          4,
          delta,
        );
        pointerCurrent.y = THREE.MathUtils.damp(
          pointerCurrent.y,
          pointerTarget.y,
          4,
          delta,
        );

        mannequinGroup.rotation.y =
          Math.sin(elapsed * 0.42) * 0.16 + pointerCurrent.x * 0.22;
        orbitGroup.rotation.y = elapsed * 0.28;
        spoolGroup.rotation.x = elapsed * 0.9;
      }

      if (enteringRef.current) {
        enterProgressRef.current = Math.min(
          1,
          enterProgressRef.current + delta / 2.2,
        );
        const t = enterProgressRef.current;
        const eased = 1 - Math.pow(1 - t, 3);

        leftDrape.position.x = -2.95 - eased * 2.8;
        rightDrape.position.x = 2.95 + eased * 2.8;
        camera.position.z = 4.65 - eased * 2.75;
        camera.position.y = 1.48 + eased * 0.16;
        camera.lookAt(0, 1.42, 0);

        if (t >= 1) {
          disposed = true;
          onCompleteRef.current();
          return;
        }
      } else {
        camera.position.x = pointerCurrent.x * 0.16;
        camera.position.y = 1.48 - pointerCurrent.y * 0.08;
        camera.lookAt(0, 1.32, 0);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);

      envRT.dispose();
      woolColor.dispose();
      woolBump.dispose();
      shadowDiscTex.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      woolMat.dispose();
      liningSilkMat.dispose();
      walnutMat.dispose();
      brassMat.dispose();
      chalkThreadMat.dispose();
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
      className={`fixed inset-0 z-50 bg-[#141413] text-[#F5F4F1] overflow-hidden transition-opacity duration-700 ${
        isEntering ? 'opacity-95' : 'opacity-100'
      }`}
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

      {/* Dedicated WebGL Mount Container */}
      <div
        ref={canvasMountRef}
        onClick={triggerEntrance}
        className="absolute inset-0 w-full h-full cursor-pointer"
        aria-hidden="true"
      />

      {/* Graceful 2D Editorial Fallback when WebGL unavailable */}
      {webglFallback && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#141413]">
          <img
            src={assetUrl('src/assets/images/ahs_atelier_hero_1798547041228.jpg')}
            alt="AHS - House of Bespoke Atelier"
            className="w-full h-full object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/55 to-[#141413]/75" />
        </div>
      )}

      {/* Top HUD Bar */}
      <div className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-6">
        <div className="flex items-center gap-4">
          <AhsLogo surface="dark" className="h-10 sm:h-12 w-auto" />
        </div>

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

      {/* Bottom Invitation Overlay (Leaves center 3D dress form unobstructed) */}
      <div className="absolute bottom-0 inset-x-0 z-20 px-6 sm:px-10 pt-16 pb-8 sm:pb-10 bg-gradient-to-t from-[#141413] via-[#141413]/85 to-transparent pointer-events-none">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C5A572] mb-2">
              Bespoke Commercial Growth Proposal · DHA Karachi
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F5F4F1] headline-balance">
              AHS - House of Bespoke
            </h1>
            <div className="mt-3 flex items-center gap-3 text-xs text-[#F5F4F1]/65">
              <span>Prepared by</span>
              <RexMediaLogo surface="dark" className="h-4 w-auto" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pointer-events-auto">
            <button
              type="button"
              onClick={triggerEntrance}
              disabled={isEntering}
              className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium bg-[#C5A572] text-[#141413] hover:bg-[#d4b686] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
            >
              <span>{isEntering ? 'Entering Atelier...' : 'Enter the Atelier'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _dummy = new THREE.Object3D();
const _tempColor = new THREE.Color();

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.48
    );
    gradient.addColorStop(0, 'rgba(132, 192, 156, 0.24)');
    gradient.addColorStop(0.42, 'rgba(0, 0, 0, 0.45)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function HeroSculpture() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    // Detect software WebGL strictly from renderer string
    const isSoftwareGl = (() => {
      try {
        const testCanvas = document.createElement('canvas');
        const gl =
          testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl && !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D geometric sculpture representing software architecture and structured digital systems'
    );
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.45, 7.6);
    camera.lookAt(0, 0, 0);

    // Mandatory studio environment map for realistic PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xcfe4d8, 0x161918, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.5);
    keyLight.position.set(5, 6, 5);
    keyLight.castShadow = !isSoftwareGl && !isMobile;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    const d = 4;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x84c09c, 1.9);
    rimLight.position.set(-5.5, 2.5, -4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xaabbc4, 0.75);
    fillLight.position.set(-4, -3, 3.5);
    scene.add(fillLight);

    // Disposable tracking lists
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Curated PBR material library with distinct roughness/metalness variation
    const obsidianMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x141817,
        metalness: 0.72,
        roughness: 0.24,
        clearcoat: 0.65,
        clearcoatRoughness: 0.16,
      })
    );

    const titaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd4d1c8,
        metalness: 0.92,
        roughness: 0.22,
        clearcoat: 0.2,
      })
    );

    const satinEmeraldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x6ea886,
        metalness: 0.85,
        roughness: 0.34,
        emissive: 0x1c3a29,
        emissiveIntensity: 0.45,
      })
    );

    const brushedGraphiteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2a312e,
        metalness: 0.65,
        roughness: 0.56,
      })
    );

    const warmIvoryCeramicMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe6e0d4,
        metalness: 0.08,
        roughness: 0.68,
      })
    );

    const glassShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd8ebe0,
        metalness: 0.02,
        roughness: 0.08,
        ior: 1.52,
        thickness: 0.9,
        transmission: isSoftwareGl || isMobile ? 0 : 0.86,
        transparent: true,
        opacity: isSoftwareGl || isMobile ? 0.26 : 1,
        depthWrite: false,
      })
    );

    const wireCoreMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x84c09c,
        wireframe: true,
        transparent: true,
        opacity: 0.5,
      })
    );

    // Master sculpture group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Primary Core: Faceted Obsidian Octahedron
    const coreGeo = trackGeo(new THREE.OctahedronGeometry(0.86, 0));
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
    coreMesh.castShadow = true;
    coreMesh.receiveShadow = true;
    rootGroup.add(coreMesh);

    // 2. Inner Lattice Wireframe Cage around Core
    const cageGeo = trackGeo(new THREE.IcosahedronGeometry(1.06, 0));
    const cageMesh = new THREE.Mesh(cageGeo, wireCoreMat);
    rootGroup.add(cageMesh);

    // 3. Outer Optical Glass Faceted Shell
    const shellGeo = trackGeo(new THREE.DodecahedronGeometry(1.22, 0));
    const shellMesh = new THREE.Mesh(shellGeo, glassShellMat);
    shellMesh.renderOrder = 2;
    rootGroup.add(shellMesh);

    // 4. Inner Emerald Precision Core Bevel Accents (6 diamond pins along axes)
    const pinGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.42, 4));
    const pinGroup = new THREE.Group();
    const axes: [number, number, number, number, number, number][] = [
      [0, 1.0, 0, 0, 0, 0],
      [0, -1.0, 0, Math.PI, 0, 0],
      [1.0, 0, 0, 0, 0, -Math.PI / 2],
      [-1.0, 0, 0, 0, 0, Math.PI / 2],
      [0, 0, 1.0, Math.PI / 2, 0, 0],
      [0, 0, -1.0, -Math.PI / 2, 0, 0],
    ];
    axes.forEach(([x, y, z, rx, ry, rz]) => {
      const m = new THREE.Mesh(pinGeo, satinEmeraldMat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      pinGroup.add(m);
    });
    rootGroup.add(pinGroup);

    // 5. Outer Titanium Architectural Gimbal Ring (extruded with chamfered bevel)
    const ringOuterShape = new THREE.Shape();
    ringOuterShape.absarc(0, 0, 2.08, 0, Math.PI * 2, false);
    const ringHolePath = new THREE.Path();
    ringHolePath.absarc(0, 0, 1.9, 0, Math.PI * 2, true);
    ringOuterShape.holes.push(ringHolePath);

    const outerRingGeo = trackGeo(
      new THREE.ExtrudeGeometry(ringOuterShape, {
        depth: 0.14,
        curveSegments: 64,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 3,
      })
    );
    outerRingGeo.center();

    const outerRingGroup = new THREE.Group();
    const outerRingMesh = new THREE.Mesh(outerRingGeo, titaniumMat);
    outerRingMesh.castShadow = true;
    outerRingMesh.receiveShadow = true;
    outerRingGroup.add(outerRingMesh);

    // 6. 4 Chamfered Mounting Brackets on the Outer Gimbal Ring
    const bracketGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.34, 0.28));
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const bracket = new THREE.Mesh(bracketGeo, brushedGraphiteMat);
      bracket.position.set(Math.cos(angle) * 2.0, Math.sin(angle) * 2.0, 0);
      bracket.rotation.z = angle + Math.PI / 2;
      outerRingGroup.add(bracket);
    }
    outerRingGroup.rotation.set(0.45, 0.25, 0.18);
    rootGroup.add(outerRingGroup);

    // 7. Mid Counter-Rotating Emerald-Alloy Meridian Ring
    const midRingGroup = new THREE.Group();
    const midRingGeo = trackGeo(new THREE.TorusGeometry(1.62, 0.042, 20, 96));
    const midRingMesh = new THREE.Mesh(midRingGeo, satinEmeraldMat);
    midRingGroup.add(midRingMesh);

    // 8. Instanced Horological Calibration Ticks along Mid Ring (36 ticks)
    const tickCount = 36;
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.02, 0.11, 0.065));
    const tickInstanced = new THREE.InstancedMesh(tickGeo, warmIvoryCeramicMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const radius = 1.62;
      const isMajor = i % 9 === 0;
      _dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      _dummy.scale.set(isMajor ? 1.5 : 1, isMajor ? 1.55 : 0.9, isMajor ? 1.3 : 1);
      _dummy.updateMatrix();
      tickInstanced.setMatrixAt(i, _dummy.matrix);
    }
    tickInstanced.instanceMatrix.needsUpdate = true;
    tickInstanced.computeBoundingSphere();
    midRingGroup.add(tickInstanced);
    midRingGroup.rotation.set(-0.62, 0.78, 0.35);
    rootGroup.add(midRingGroup);

    // 9. Inner Graphite Orbital Track
    const innerRingGroup = new THREE.Group();
    const innerRingGeo = trackGeo(new THREE.TorusGeometry(1.38, 0.022, 16, 84));
    const innerRingMesh = new THREE.Mesh(innerRingGeo, brushedGraphiteMat);
    innerRingGroup.add(innerRingMesh);

    // 10. 3 Ceramic Satellite Anchors orbiting along inner ring
    const satGeo = trackGeo(new THREE.OctahedronGeometry(0.095, 0));
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3;
      const sat = new THREE.Mesh(satGeo, i === 0 ? satinEmeraldMat : warmIvoryCeramicMat);
      sat.position.set(Math.cos(angle) * 1.38, Math.sin(angle) * 1.38, 0);
      innerRingGroup.add(sat);
    }
    innerRingGroup.rotation.set(1.15, -0.35, 0.5);
    rootGroup.add(innerRingGroup);

    // 11. Subtle Instanced Architectural Node Field (42 micro-octahedra)
    const nodeCount = 42;
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.036, 0));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.7,
        roughness: 0.32,
      })
    );
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeGroup = new THREE.Group();
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.48 + ((i * 37) % 10) * 0.055;
      _dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.82,
        r * Math.sin(phi) * Math.sin(theta)
      );
      _dummy.rotation.set(i * 0.3, i * 0.7, 0);
      const s = 0.7 + ((i * 19) % 7) * 0.14;
      _dummy.scale.set(s, s, s);
      _dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, _dummy.matrix);
      _tempColor.set(i % 3 === 0 ? 0x84c09c : i % 3 === 1 ? 0xe6e0d4 : 0x5c6862);
      nodesMesh.setColorAt(i, _tempColor);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    nodesMesh.computeBoundingSphere();
    nodeGroup.add(nodesMesh);
    scene.add(nodeGroup);

    // 12. Grounded Soft Contact Shadow Disc directly underneath
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowGeo = trackGeo(new THREE.PlaneGeometry(5.6, 5.6));
    const shadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.42;
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer, drag, and scroll state
    let pointerX = 0;
    let pointerY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let isDragging = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        targetRotY += dx * 0.008;
        targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.006, -0.75, 0.75);
        if (prefersReducedMotion) renderStaticOnce();
      } else {
        pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const handlePointerUp = () => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / 900, 1);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('scroll', handleScroll, { passive: true });
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 120);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function renderStaticOnce() {
      rootGroup.rotation.set(targetRotX + 0.14, targetRotY + 0.4, 0);
      renderer.render(scene, camera);
    }

    function tick() {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      // Smooth damped pointer parallax + user drag orbit
      const goalX = targetRotX + pointerY * 0.14 + scrollFactor * 0.25;
      const goalY = targetRotY + pointerX * 0.24 + scrollFactor * 0.45;
      currentRotX = THREE.MathUtils.damp(currentRotX, goalX, 4.5, delta);
      currentRotY = THREE.MathUtils.damp(currentRotY, goalY, 4.5, delta);

      // Gentle float & continuous harmonic mechanical rotation
      rootGroup.position.y = Math.sin(elapsed * 0.85) * 0.11 - scrollFactor * 0.28;
      rootGroup.rotation.set(currentRotX, currentRotY + elapsed * 0.14, 0);

      outerRingGroup.rotation.z = 0.18 + elapsed * 0.11;
      midRingGroup.rotation.y = 0.78 - elapsed * 0.18;
      innerRingGroup.rotation.x = 1.15 + elapsed * 0.24;
      coreMesh.rotation.y = -elapsed * 0.28;
      cageMesh.rotation.x = elapsed * 0.19;
      shellMesh.rotation.y = elapsed * 0.09;
      pinGroup.rotation.y = -elapsed * 0.28;
      nodeGroup.rotation.y = elapsed * 0.05;
      nodeGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.06;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (prefersReducedMotion) {
      renderStaticOnce();
    } else {
      tick();
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        className="w-full h-full flex items-center justify-center relative"
        aria-label="Geometric architectural emblem"
      >
        <svg viewBox="0 0 360 360" className="w-[82%] max-w-[360px] h-auto" fill="none">
          <circle cx="180" cy="180" r="142" stroke="#D4D1C8" strokeWidth="1.5" strokeOpacity="0.45" />
          <ellipse cx="180" cy="180" rx="142" ry="56" transform="rotate(-24 180 180)" stroke="#84C09C" strokeWidth="1.5" />
          <ellipse cx="180" cy="180" rx="112" ry="44" transform="rotate(32 180 180)" stroke="#F2EFE8" strokeWidth="1" strokeOpacity="0.55" />
          <polygon points="180,104 238,180 180,256 122,180" fill="#161C19" stroke="#84C09C" strokeWidth="1.5" />
          <polygon points="180,126 216,180 180,234 144,180" stroke="#E6E0D4" strokeWidth="1" strokeOpacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full relative"
    />
  );
}

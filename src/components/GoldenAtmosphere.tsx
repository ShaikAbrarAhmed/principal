import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Soft radial bokeh sprite texture generated once offscreen (zero network cost). */
function createGlowTexture(): THREE.CanvasTexture {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
  grad.addColorStop(0.28, 'rgba(227, 203, 157, 0.72)');
  grad.addColorStop(0.62, 'rgba(196, 158, 94, 0.2)');
  grad.addColorStop(1, 'rgba(196, 158, 94, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Subtle curved teardrop petal geometry for realistic light catch as petals tumble in 3D. */
function createPetalGeometry(): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(0.42, 0.56, 6, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const ny = (y + 0.28) / 0.56; // 0 (stem base) -> 1 (tip)
    const widthProfile = Math.sin(Math.pow(ny, 0.78) * Math.PI);
    const shapedX = x * (0.14 + 0.96 * widthProfile);
    // Gentle cup + S-curve along petal length
    const cupZ = -Math.pow(shapedX * 2.2, 2) * 0.08 + Math.sin(ny * Math.PI) * 0.05;
    pos.setXYZ(i, shapedX, y, cupZ);
  }
  geo.computeVertexNormals();
  return geo;
}

interface DustProps {
  density?: number;
  className?: string;
}

/**
 * 3D floating golden dust motes & subtle gilded halo ring.
 * Uses IntersectionObserver so it sleeps cleanly when scrolled out of view.
 */
export function GoldenDustCanvas({ density = 140, className }: DustProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return; // WebGL unavailable — CSS radial gradients provide elegant fallback.
    }

    const reduced = prefersReducedMotion();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 11;

    const glowTex = createGlowTexture();
    const positions = new Float32Array(density * 3);
    const speeds = new Float32Array(density);
    const phases = new Float32Array(density);
    const colors = new Float32Array(density * 3);

    const palette = [
      new THREE.Color('#f7e8c8'),
      new THREE.Color('#dfbe82'),
      new THREE.Color('#c49e5e'),
      new THREE.Color('#f3d7b3'),
    ];

    for (let i = 0; i < density; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      speeds[i] = 0.08 + Math.random() * 0.24;
      phases[i] = Math.random() * Math.PI * 2;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.26,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Subtle delicate tilted gold orbital ring in far background for 3D parallax depth
    const ringGeo = new THREE.TorusGeometry(4.4, 0.009, 8, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc49e5e,
      transparent: true,
      opacity: 0.16,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(0, 0, -4.2);
    ring.rotation.x = 1.18;
    ring.rotation.y = 0.28;
    scene.add(ring);

    let pointerX = 0;
    let pointerY = 0;
    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const renderFrame = (elapsed: number) => {
      if (!reduced) {
        const pos = geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < density; i++) {
          let y = pos.getY(i) + speeds[i] * 0.012;
          const x = pos.getX(i) + Math.sin(elapsed * 0.45 + phases[i]) * 0.0028;
          if (y > 6.8) y = -6.8;
          pos.setXY(i, x, y);
        }
        pos.needsUpdate = true;

        points.rotation.y = elapsed * 0.018;
        ring.rotation.z = elapsed * 0.025;
        camera.position.x += (pointerX * 0.65 - camera.position.x) * 0.035;
        camera.position.y += (-pointerY * 0.45 - camera.position.y) * 0.035;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
    };

    renderFrame(0);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      renderFrame(clock.getElapsedTime());
    };

    if (!reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      rafId = requestAnimationFrame(animate);
    }
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      glowTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [density]);

  return (
    <div
      ref={mountRef}
      className={className}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}

interface PetalsProps {
  count?: number;
}

/**
 * 3D silk petals gently drifting and tumbling in warm golden light for the Finale.
 */
export function FloatingPetalsCanvas({ count = 34 }: PetalsProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const reduced = prefersReducedMotion();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 11.5;

    // Warm candlelight + cool subtle rim light
    scene.add(new THREE.AmbientLight(0xf6dfba, 0.85));
    const keyLight = new THREE.DirectionalLight(0xffe1a8, 1.8);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x8e2e44, 1.6, 28);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const petalGeo = createPetalGeometry();
    const petalMaterials = [
      new THREE.MeshStandardMaterial({
        color: 0xf4e8d5, // warm ivory
        roughness: 0.62,
        metalness: 0.08,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
      }),
      new THREE.MeshStandardMaterial({
        color: 0xd9b980, // antique champagne gold
        roughness: 0.42,
        metalness: 0.36,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      }),
      new THREE.MeshStandardMaterial({
        color: 0x7c2d3e, // deep muted velvet burgundy
        roughness: 0.72,
        metalness: 0.05,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      }),
    ];

    interface PetalState {
      mesh: THREE.Mesh;
      vy: number;
      swayAmp: number;
      swayFreq: number;
      phase: number;
      rotX: number;
      rotY: number;
      rotZ: number;
      baseX: number;
    }

    const petals: PetalState[] = [];
    for (let i = 0; i < count; i++) {
      const mat = petalMaterials[i % petalMaterials.length];
      const mesh = new THREE.Mesh(petalGeo, mat);
      const scale = 0.65 + Math.random() * 0.85;
      mesh.scale.setScalar(scale);
      const baseX = (Math.random() - 0.5) * 18;
      mesh.position.set(
        baseX,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8 - 1
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      scene.add(mesh);
      petals.push({
        mesh,
        vy: 0.28 + Math.random() * 0.36,
        swayAmp: 0.45 + Math.random() * 0.85,
        swayFreq: 0.35 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        rotX: 0.22 + Math.random() * 0.48,
        rotY: 0.18 + Math.random() * 0.42,
        rotZ: 0.1 + Math.random() * 0.28,
        baseX,
      });
    }

    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const render = (t: number) => {
      if (!reduced) {
        for (const p of petals) {
          p.mesh.position.y -= p.vy * 0.016;
          p.mesh.position.x = p.baseX + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
          p.mesh.rotation.x += p.rotX * 0.012;
          p.mesh.rotation.y += p.rotY * 0.012;
          p.mesh.rotation.z += p.rotZ * 0.008;
          if (p.mesh.position.y < -7.4) {
            p.mesh.position.y = 7.4;
            p.baseX = (Math.random() - 0.5) * 18;
          }
        }
      }
      renderer.render(scene, camera);
    };

    render(0);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      render(clock.getElapsedTime());
    };

    if (!reduced) rafId = requestAnimationFrame(animate);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      petalGeo.dispose();
      petalMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [count]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
}


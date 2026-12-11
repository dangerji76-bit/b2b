import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type NodeDef = {
  id: string;
  position: [number, number, number];
  color: number;
  size: number;
  label: string;
  kind: 'region' | 'system';
};

const NODES: NodeDef[] = [
  { id: 'india', position: [-4.2, 0.4, 0], color: 0x2dd4bf, size: 0.62, label: 'IN', kind: 'region' },
  { id: 'usa', position: [4.2, 0.4, 0], color: 0x38bdf8, size: 0.62, label: 'US', kind: 'region' },
  { id: 'core', position: [0, -0.4, 0], color: 0xf8fafc, size: 0.5, label: 'CORE', kind: 'system' },
  { id: 'net', position: [-1.6, 1.9, 1.2], color: 0x0ea5e9, size: 0.4, label: 'NET', kind: 'system' },
  { id: 'print', position: [1.7, 1.7, 0.9], color: 0x0ea5e9, size: 0.4, label: 'PRINT', kind: 'system' },
  { id: 'cam', position: [0, -2.2, 1.4], color: 0x0d9488, size: 0.4, label: 'CAM', kind: 'system' },
  { id: 'net2', position: [-3.1, 2.2, -1.2], color: 0x0ea5e9, size: 0.28, label: '', kind: 'system' },
  { id: 'print2', position: [3.2, 2.4, -1.1], color: 0x0ea5e9, size: 0.28, label: '', kind: 'system' },
  { id: 'cam2', position: [1.4, -2.9, -1.3], color: 0x0d9488, size: 0.28, label: '', kind: 'system' },
  { id: 'cam3', position: [-1.7, -3.0, -1.2], color: 0x0d9488, size: 0.28, label: '', kind: 'system' },
];

const LINKS: [string, string][] = [
  ['india', 'core'],
  ['usa', 'core'],
  ['core', 'net'],
  ['core', 'print'],
  ['core', 'cam'],
  ['india', 'net2'],
  ['usa', 'print2'],
  ['net', 'net2'],
  ['print', 'print2'],
  ['cam', 'cam2'],
  ['cam', 'cam3'],
];

export default function NetworkCanvas({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, -1.2, 12.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const nodeMap = new Map<string, THREE.Mesh>();
    const labels: { mesh: THREE.Sprite; def: NodeDef }[] = [];

    const dot = new THREE.Texture();
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = dotCanvas.height = 128;
    const dctx = dotCanvas.getContext('2d')!;
    const grad = dctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.9)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    dctx.fillStyle = grad;
    dctx.fillRect(0, 0, 128, 128);
    dot.image = dotCanvas;
    dot.colorSpace = THREE.SRGBColorSpace;
    dot.needsUpdate = true;

    for (const def of NODES) {
      const geo = new THREE.SphereGeometry(def.size, 32, 32);
      const mat = new THREE.MeshBasicMaterial({ color: def.color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...def.position);
      group.add(mesh);
      nodeMap.set(def.id, mesh);

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: dot, color: def.color, transparent: true, opacity: 0.45, depthWrite: false })
      );
      halo.scale.setScalar(def.size * 4.5);
      mesh.add(halo);

      if (def.label) {
        const lc = document.createElement('canvas');
        lc.width = 256;
        lc.height = 80;
        const ctx = lc.getContext('2d')!;
        ctx.font = '600 40px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = def.kind === 'region' ? '#7DD3FC' : '#CBD5E1';
        ctx.fillText(def.label, 128, 40);
        const lt = new THREE.CanvasTexture(lc);
        lt.colorSpace = THREE.SRGBColorSpace;
        const sprite = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: lt, transparent: true, depthWrite: false, opacity: 0.95 })
        );
        sprite.scale.set(1.5, 0.47, 1);
        sprite.position.set(0, def.size + 0.45, 0);
        mesh.add(sprite);
        labels.push({ mesh: sprite, def });
      }
    }

    const lineMats: THREE.LineBasicMaterial[] = [];
    for (const [a, b] of LINKS) {
      const na = nodeMap.get(a)!;
      const nb = nodeMap.get(b)!;
      const geo = new THREE.BufferGeometry().setFromPoints([na.position, nb.position]);
      const mat = new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.7 });
      group.add(new THREE.Line(geo, mat));
      lineMats.push(mat);
    }

    const pulseGeo = new THREE.SphereGeometry(0.07, 12, 12);
    const pulses = LINKS.map(([a, b], i) => {
      const mesh = new THREE.Mesh(
        pulseGeo,
        new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0x2dd4bf : 0x38bdf8 })
      );
      group.add(mesh);
      return { mesh, a: nodeMap.get(a)!.position, b: nodeMap.get(b)!.position, speed: 0.18 + Math.random() * 0.22, offset: Math.random() };
    });

    const starsGeo = new THREE.BufferGeometry();
    const starCount = 220;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 30;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 4;
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starsGeo,
      new THREE.PointsMaterial({ map: dot, color: 0x64748b, size: 0.14, transparent: true, opacity: 0.6, depthWrite: false })
    );
    scene.add(stars);

    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let raf = 0;
    let running = true;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!running) return;
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (prefersReduced) {
        group.rotation.y += 0;
      } else {
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, pointerX * 0.28, 0.04);
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, pointerY * 0.12, 0.04);
        group.position.y = Math.sin(t * 0.5) * 0.08;
      }

      for (const p of pulses) {
        const k = (t * p.speed + p.offset) % 1;
        p.mesh.position.lerpVectors(p.a, p.b, k);
        const s = 0.5 + Math.sin(k * Math.PI) * 0.8;
        p.mesh.scale.setScalar(s);
      }

      stars.rotation.y = t * 0.008;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          const m = obj.material as THREE.Material | THREE.Material[];
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else m.dispose();
        }
      });
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const teal = 0x4fd8c4;
const purple = 0xb39dfa;
const blue = 0x76b7ff;
const white = 0xe9ecf1;

export default function DataPipelineScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId = 0;
    const clock = new THREE.Clock();
    const scene = new THREE.Scene();
    const rect = container.getBoundingClientRect();
    const camera = new THREE.PerspectiveCamera(42, rect.width / rect.height, 0.1, 100);
    camera.position.set(0, 1.15, 7.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(rect.width, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const root = new THREE.Group();
    root.rotation.x = -0.08;
    scene.add(root);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(4, 5, 6);
    scene.add(key);

    const tealLight = new THREE.PointLight(teal, 8, 10, 2);
    tealLight.position.set(-3.2, 1.8, 2.8);
    scene.add(tealLight);

    const purpleLight = new THREE.PointLight(purple, 7, 10, 2);
    purpleLight.position.set(3.2, 1.5, 2.4);
    scene.add(purpleLight);

    const grid = new THREE.GridHelper(8.2, 18, teal, 0x28313c);
    grid.position.y = -1.15;
    const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMaterials.forEach((material) => {
      material.transparent = true;
      material.opacity = 0.18;
    });
    root.add(grid);

    const nodePositions = [
      new THREE.Vector3(-2.7, -0.05, 0),
      new THREE.Vector3(-0.9, 0.15, 0),
      new THREE.Vector3(0.95, -0.02, 0),
      new THREE.Vector3(2.75, 0.18, 0),
    ];

    const nodes: THREE.Group[] = [];

    const sourceGroup = new THREE.Group();
    [-0.22, 0, 0.22].forEach((y, index) => {
      const cylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.18, 32),
        new THREE.MeshStandardMaterial({
          color: index === 1 ? 0x244f52 : 0x17383d,
          emissive: teal,
          emissiveIntensity: 0.24,
          metalness: 0.35,
          roughness: 0.34,
        })
      );
      cylinder.position.y = y;
      sourceGroup.add(cylinder);
    });
    sourceGroup.position.copy(nodePositions[0]);
    root.add(sourceGroup);
    nodes.push(sourceGroup);

    const processGroup = new THREE.Group();
    const processor = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.52, 1),
      new THREE.MeshStandardMaterial({
        color: 0x252847,
        emissive: purple,
        emissiveIntensity: 0.34,
        metalness: 0.58,
        roughness: 0.28,
      })
    );
    processGroup.add(processor);
    const processorRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.022, 12, 80),
      new THREE.MeshBasicMaterial({ color: purple, transparent: true, opacity: 0.7 })
    );
    processorRing.rotation.x = Math.PI / 2.6;
    processGroup.add(processorRing);
    processGroup.position.copy(nodePositions[1]);
    root.add(processGroup);
    nodes.push(processGroup);

    const warehouseGroup = new THREE.Group();
    const warehouse = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.82, 0.74),
      new THREE.MeshStandardMaterial({
        color: 0x17313f,
        emissive: blue,
        emissiveIntensity: 0.23,
        metalness: 0.5,
        roughness: 0.32,
      })
    );
    warehouseGroup.add(warehouse);
    const warehouseEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(warehouse.geometry),
      new THREE.LineBasicMaterial({ color: blue, transparent: true, opacity: 0.76 })
    );
    warehouseGroup.add(warehouseEdges);
    warehouseGroup.position.copy(nodePositions[2]);
    root.add(warehouseGroup);
    nodes.push(warehouseGroup);

    const analyticsGroup = new THREE.Group();
    const heights = [0.44, 0.72, 1.0];
    heights.forEach((height, index) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, height, 0.34),
        new THREE.MeshStandardMaterial({
          color: index === 2 ? 0x3f8d88 : 0x214c51,
          emissive: teal,
          emissiveIntensity: 0.34 + index * 0.08,
          metalness: 0.25,
          roughness: 0.3,
        })
      );
      bar.position.set((index - 1) * 0.34, -0.5 + height / 2, 0);
      analyticsGroup.add(bar);
    });
    analyticsGroup.position.copy(nodePositions[3]);
    root.add(analyticsGroup);
    nodes.push(analyticsGroup);

    const connectorMaterial = new THREE.LineBasicMaterial({
      color: white,
      transparent: true,
      opacity: 0.28,
    });

    const segments: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (let index = 0; index < nodePositions.length - 1; index += 1) {
      const start = nodePositions[index].clone();
      const end = nodePositions[index + 1].clone();
      start.y += 0.02;
      end.y += 0.02;
      segments.push([start, end]);

      const points = [start, end];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      root.add(new THREE.Line(geometry, connectorMaterial));
    }

    const particleGeometry = new THREE.SphereGeometry(0.055, 12, 12);
    const particleMaterials = [teal, purple, blue].map(
      (color) =>
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.96,
        })
    );

    const particles = Array.from({ length: 15 }, (_, index) => {
      const mesh = new THREE.Mesh(
        particleGeometry,
        particleMaterials[index % particleMaterials.length]
      );
      const segmentIndex = index % segments.length;
      const progress = (index / 15 + segmentIndex * 0.09) % 1;
      mesh.userData = {
        segmentIndex,
        progress,
        speed: 0.14 + (index % 5) * 0.014,
      };
      root.add(mesh);
      return mesh;
    });

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.01, 12, 120),
      new THREE.MeshBasicMaterial({ color: teal, transparent: true, opacity: 0.13 })
    );
    halo.rotation.x = Math.PI / 2.15;
    halo.rotation.z = 0.18;
    root.add(halo);

    let targetRotationX = -0.08;
    let targetRotationY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetRotationY = normalizedX * 0.22;
      targetRotationX = -0.08 - normalizedY * 0.11;
    };

    const handlePointerLeave = () => {
      targetRotationX = -0.08;
      targetRotationY = 0;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      root.rotation.x += (targetRotationX - root.rotation.x) * 0.035;
      root.rotation.y += (targetRotationY - root.rotation.y) * 0.035;

      nodes.forEach((node, index) => {
        node.position.y = nodePositions[index].y + Math.sin(elapsed * 1.1 + index * 0.9) * 0.055;
      });

      processor.rotation.x = elapsed * 0.28;
      processor.rotation.y = elapsed * 0.35;
      processorRing.rotation.z = elapsed * 0.36;
      warehouseGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.08;
      halo.rotation.z = 0.18 + elapsed * 0.035;

      particles.forEach((particle) => {
        const data = particle.userData as {
          segmentIndex: number;
          progress: number;
          speed: number;
        };
        data.progress += data.speed * 0.016;
        if (data.progress > 1) data.progress = 0;
        const [start, end] = segments[data.segmentIndex];
        particle.position.lerpVectors(start, end, data.progress);
        particle.position.y += Math.sin(elapsed * 4 + data.segmentIndex) * 0.035;
        const pulse = 0.78 + Math.sin(elapsed * 5 + data.progress * 6) * 0.22;
        particle.scale.setScalar(pulse);
      });

      renderer.render(scene, camera);
    };

    animate();

    const resizeObserver = new ResizeObserver(() => {
      const box = container.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) return;
      camera.aspect = box.width / box.height;
      camera.updateProjectionMatrix();
      renderer.setSize(box.width, box.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.LineSegments) {
          object.geometry?.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material?.dispose());
        }
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-line bg-card/45">
      <div ref={containerRef} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">
          Interactive data flow
        </span>
        <span className="rounded-full border border-line bg-bg/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-dim backdrop-blur">
          Move cursor
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 grid grid-cols-4 gap-1 border-t border-line/80 bg-bg/70 px-3 py-3 text-center backdrop-blur-sm">
        {["Sources", "Transform", "Warehouse", "Insights"].map((label) => (
          <span key={label} className="font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

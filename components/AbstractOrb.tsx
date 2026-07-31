"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AbstractOrb() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId: number;
    const clock = new THREE.Clock();

    const scene = new THREE.Scene();
    const rect = container.getBoundingClientRect();
    const camera = new THREE.PerspectiveCamera(40, rect.width / rect.height, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(rect.width, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshBasicMaterial({ color: 0x4fd8c4, wireframe: true, transparent: true, opacity: 0.7 })
    );
    group.add(core);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.7, 0.012, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xe9ecf1, transparent: true, opacity: 0.35 })
    );
    ring1.rotation.x = Math.PI / 2.5;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.008, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xb39dfa, transparent: true, opacity: 0.3 })
    );
    ring2.rotation.x = Math.PI / 3.2;
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    const dotCount = 14;
    const dotGeo = new THREE.SphereGeometry(0.03, 8, 8);
    for (let i = 0; i < dotCount; i++) {
      const dot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0x4fd8c4 }));
      const angle = (i / dotCount) * Math.PI * 2;
      dot.position.set(Math.cos(angle) * 1.7, Math.sin(angle) * 1.7, 0);
      ring1.add(dot);
    }

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      core.rotation.x = t * 0.15;
      core.rotation.y = t * 0.22;
      const breathe = 1 + Math.sin(t * 1.1) * 0.04;
      core.scale.setScalar(breathe);
      ring1.rotation.z = t * 0.18;
      ring2.rotation.z = -t * 0.12;
      group.rotation.y = Math.sin(t * 0.25) * 0.15;
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver(() => {
      const box = container.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) return;
      camera.aspect = box.width / box.height;
      camera.updateProjectionMatrix();
      renderer.setSize(box.width, box.height);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.dispose();
      scene.clear();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
}

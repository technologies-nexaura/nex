"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { Points } from "three";

function Stars({ reducedMotion }: { reducedMotion: boolean }) {
  const points = useRef<Points>(null);
  const positions = useMemo(() => {
    const values: number[] = [];
    for (let i = 0; i < 120; i++) {
      const angle = i * 2.4;
      const radius = 2.4 + (i % 19) / 12;
      values.push(Math.cos(angle) * radius, Math.sin(angle) * radius, ((i % 11) - 5) / 5);
    }
    return new Float32Array(values);
  }, []);

  useFrame((_, delta) => {
    if (points.current && !reducedMotion) {
      points.current.rotation.z += delta * 0.015;
    }
  });

  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry><pointsMaterial color="#25c7e8" size={0.018} transparent opacity={0.65} /></points>;
}

export default function StarField() {
  const reducedMotion = useReducedMotion() === true;
  return <div className="star-field" aria-hidden="true"><Canvas frameloop={reducedMotion ? "demand" : "always"} dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 50 }} fallback={<span />}><Stars reducedMotion={reducedMotion} /></Canvas></div>;
}

"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Purposeful 3D Ledger Telemetry Orbiters & Structural Grid (replaces random particles/coins, R-19 & R-22).
 * Represents the two core financial invariants of Catetan Duit in 3D space:
 * 1) Top-right emerald plate: SAFE (<75%) Envelope Threshold Bar
 * 2) Bottom-left sky plate: Daily Spending Pacing Quota Node
 * 3) Subtle orthographic accounting grid behind the hardware chassis
 */
export function Particles({
  paused = false,
  activeScreen = 0,
}: {
  count?: number;
  paused?: boolean;
  activeScreen?: number;
}) {
  const safePlateRef = useRef<THREE.Group>(null);
  const pacingPlateRef = useRef<THREE.Group>(null);
  const gridGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (paused) return;
    const t = state.clock.elapsedTime;

    if (safePlateRef.current) {
      const targetY = 1.15 + Math.sin(t * 1.6) * 0.06 + (activeScreen % 2) * 0.08;
      const targetRotY = -0.28 + state.pointer.x * 0.18;
      safePlateRef.current.position.y = THREE.MathUtils.damp(
        safePlateRef.current.position.y,
        targetY,
        4,
        delta
      );
      safePlateRef.current.rotation.y = THREE.MathUtils.damp(
        safePlateRef.current.rotation.y,
        targetRotY,
        4,
        delta
      );
    }

    if (pacingPlateRef.current) {
      const targetY = -1.05 + Math.cos(t * 1.4) * 0.06 - (activeScreen % 2) * 0.08;
      const targetRotY = 0.26 + state.pointer.x * 0.18;
      pacingPlateRef.current.position.y = THREE.MathUtils.damp(
        pacingPlateRef.current.position.y,
        targetY,
        4,
        delta
      );
      pacingPlateRef.current.rotation.y = THREE.MathUtils.damp(
        pacingPlateRef.current.rotation.y,
        targetRotY,
        4,
        delta
      );
    }

    if (gridGroupRef.current) {
      gridGroupRef.current.rotation.y = THREE.MathUtils.damp(
        gridGroupRef.current.rotation.y,
        state.pointer.x * 0.06,
        3,
        delta
      );
    }
  });

  const barColor =
    activeScreen === 3 ? "#F43F5E" : activeScreen === 1 ? "#F59E0B" : "#10B981";

  return (
    <group>
      {/* Background Orthographic Ledger Calibration Grid */}
      <group ref={gridGroupRef} position={[0, 0, -0.9]}>
        <gridHelper
          args={[6.5, 13, "#27272A", "#18181B"]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </group>

      {/* Top-Right 3D Envelope Threshold Plate (SAFE / WARNING / EXCEEDED meter) */}
      <group ref={safePlateRef} position={[1.18, 1.05, 0.45]} scale={0.85} rotation={[0.06, -0.28, 0]}>
        <RoundedBox args={[1.18, 0.52, 0.06]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color="#121215" metalness={0.6} roughness={0.25} />
        </RoundedBox>
        {/* Crisp border rim */}
        <RoundedBox
          args={[1.2, 0.54, 0.04]}
          radius={0.06}
          smoothness={4}
          position={[0, 0, -0.015]}
        >
          <meshStandardMaterial color={barColor} metalness={0.5} roughness={0.3} />
        </RoundedBox>
        {/* Track background */}
        <mesh position={[0, -0.08, 0.035]}>
          <boxGeometry args={[0.92, 0.07, 0.01]} />
          <meshBasicMaterial color="#27272A" toneMapped={false} />
        </mesh>
        {/* Active envelope threshold fill bar */}
        <mesh position={[-0.12, -0.08, 0.042]}>
          <boxGeometry args={[0.68, 0.07, 0.012]} />
          <meshBasicMaterial color={barColor} toneMapped={false} />
        </mesh>
        {/* Status indicator pip */}
        <mesh position={[-0.4, 0.1, 0.038]}>
          <boxGeometry args={[0.12, 0.12, 0.01]} />
          <meshBasicMaterial color={barColor} toneMapped={false} />
        </mesh>
        <mesh position={[0.08, 0.1, 0.038]}>
          <boxGeometry args={[0.65, 0.05, 0.01]} />
          <meshBasicMaterial color="#A1A1AA" toneMapped={false} />
        </mesh>
      </group>

      {/* Bottom-Left 3D Daily Spending Pacing Node */}
      <group ref={pacingPlateRef} position={[-1.18, -0.95, 0.42]} scale={0.85} rotation={[-0.05, 0.26, 0]}>
        <RoundedBox args={[1.14, 0.48, 0.06]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color="#121215" metalness={0.6} roughness={0.25} />
        </RoundedBox>
        <RoundedBox
          args={[1.16, 0.5, 0.04]}
          radius={0.06}
          smoothness={4}
          position={[0, 0, -0.015]}
        >
          <meshStandardMaterial color="#38BDF8" metalness={0.5} roughness={0.3} />
        </RoundedBox>
        {/* Accent bar representing Daily Pacing quota */}
        <mesh position={[-0.38, 0, 0.038]}>
          <boxGeometry args={[0.08, 0.28, 0.012]} />
          <meshBasicMaterial color="#38BDF8" toneMapped={false} />
        </mesh>
        <mesh position={[0.06, 0.07, 0.038]}>
          <boxGeometry args={[0.66, 0.06, 0.01]} />
          <meshBasicMaterial color="#FAFAFA" toneMapped={false} />
        </mesh>
        <mesh position={[0.0, -0.08, 0.038]}>
          <boxGeometry args={[0.52, 0.05, 0.01]} />
          <meshBasicMaterial color="#38BDF8" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

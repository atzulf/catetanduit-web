"use client";

import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const SCREEN_TEXTURES = ["/a.jpg", "/b.jpg", "/c.jpg", "/d.jpg", "/e.jpg"];

export function PhoneModel({
  reducedMotion = false,
  activeScreen = 0,
}: {
  reducedMotion?: boolean;
  activeScreen?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const texturesRef = useRef<Record<string, THREE.Texture>>({});
  const scrollProgressRef = useRef(0);
  const transitionScaleRef = useRef(1);

  // Load and cache screen textures with proper SRGBColorSpace and toneMapped=false (#22, #23)
  useEffect(() => {
    let mounted = true;
    const loader = new THREE.TextureLoader();
    const cache = texturesRef.current;

    const targetPath = SCREEN_TEXTURES[activeScreen] || SCREEN_TEXTURES[0];

    const applyTexture = (tex: THREE.Texture) => {
      if (!mounted || !screenMatRef.current) return;
      screenMatRef.current.map = tex;
      screenMatRef.current.color.set("#ffffff");
      screenMatRef.current.needsUpdate = true;
      transitionScaleRef.current = 0.96;
    };

    if (cache[targetPath]) {
      applyTexture(cache[targetPath]);
    } else {
      loader.load(
        targetPath,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = 8;
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.needsUpdate = true;
          cache[targetPath] = texture;
          applyTexture(texture);
        },
        undefined,
        () => {}
      );
    }

    // Preload remaining screenshots in background for instant switching
    SCREEN_TEXTURES.forEach((path) => {
      if (!cache[path]) {
        loader.load(
          path,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = 4;
            tex.needsUpdate = true;
            cache[path] = tex;
          },
          undefined,
          () => {}
        );
      }
    });

    return () => {
      mounted = false;
    };
  }, [activeScreen]);

  // Dispose cached textures only when component truly unmounts (#23)
  useEffect(() => {
    const cache = texturesRef.current;
    return () => {
      Object.values(cache).forEach((t) => t.dispose());
    };
  }, []);

  // Sync scroll progress for 3D tilt choreography (#14)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const maxScroll = Math.max(1, window.innerHeight * 0.9);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    transitionScaleRef.current = THREE.MathUtils.damp(
      transitionScaleRef.current,
      1,
      8,
      delta
    );
    groupRef.current.scale.setScalar(transitionScaleRef.current);

    if (reducedMotion) {
      groupRef.current.rotation.set(0.03, -0.12, 0);
      groupRef.current.position.set(0, 0, 0);
      return;
    }

    const scrollFactor = scrollProgressRef.current;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    // Responsive 3D inspection angle combining pointer, active screen index, and scroll
    const screenAngleOffset = (activeScreen - 1.5) * 0.05;
    const targetRotY = (pointerX * Math.PI) / 6.5 + screenAngleOffset - scrollFactor * 0.28;
    const targetRotX = -(pointerY * Math.PI) / 9 + 0.04 + scrollFactor * 0.16;
    const targetRotZ = -pointerX * 0.04;

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      4.5,
      delta
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetRotX,
      4.5,
      delta
    );
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      targetRotZ,
      4.5,
      delta
    );

    const floatY = Math.sin(state.clock.elapsedTime * 1.4) * 0.055 - scrollFactor * 0.15;
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      floatY,
      4,
      delta
    );
  });

  // Exact 1080x2412 aspect ratio (0.44776): width 1.97, height 4.40 (#22)
  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer Anodized Titanium Frame with Smooth Bevels (#21) */}
      <RoundedBox args={[2.18, 4.6, 0.2]} radius={0.18} smoothness={6} position={[0, 0, -0.02]}>
        <meshStandardMaterial color="#3F3F46" metalness={0.88} roughness={0.22} />
      </RoundedBox>

      {/* Inner Dark Obsidian Chassis Bezel */}
      <RoundedBox args={[2.1, 4.52, 0.18]} radius={0.15} smoothness={6} position={[0, 0, 0]}>
        <meshStandardMaterial color="#09090B" metalness={0.5} roughness={0.35} />
      </RoundedBox>

      {/* Hardware Side Buttons (Volume & Action Key) */}
      <mesh position={[-1.1, 0.95, -0.02]}>
        <boxGeometry args={[0.03, 0.32, 0.06]} />
        <meshStandardMaterial color="#52525B" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-1.1, 0.45, -0.02]}>
        <boxGeometry args={[0.03, 0.48, 0.06]} />
        <meshStandardMaterial color="#52525B" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[1.1, 0.65, -0.02]}>
        <boxGeometry args={[0.03, 0.56, 0.06]} />
        <meshStandardMaterial color="#38BDF8" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* High-Contrast True-Aspect Screen Surface (1.97 x 4.40 = 0.4477 ratio, toneMapped=false) (#22) */}
      <mesh position={[0, 0, 0.092]}>
        <planeGeometry args={[1.97, 4.4]} />
        <meshBasicMaterial ref={screenMatRef} color="#0f172a" toneMapped={false} />
      </mesh>

      {/* 2.5D Physical Glass Reflection Layer: catches studio specular light without dimming screenshot */}
      <mesh position={[0, 0, 0.094]}>
        <planeGeometry args={[1.97, 4.4]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.16}
          roughness={0.08}
          metalness={0.1}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.06}
          color="#ffffff"
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Top Speaker / Camera Cutout Pill */}
      <RoundedBox args={[0.46, 0.09, 0.02]} radius={0.04} smoothness={4} position={[0, 2.08, 0.096]}>
        <meshBasicMaterial color="#09090B" toneMapped={false} />
      </RoundedBox>
    </group>
  );
}

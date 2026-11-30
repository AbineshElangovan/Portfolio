'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useExperience } from '@/context/ExperienceContext';

// Luminous champagne-gold ambient dust shader for light background
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;
  varying float vGoldTone;

  void main() {
    vec3 pos = position;

    // Gentle vertical and horizontal ambient floating
    pos.y += sin(uTime * 0.3 + aPhase) * 0.35;
    pos.x += cos(uTime * 0.22 + aPhase * 1.3) * 0.25;

    // Continuous fly-through depth loop on scroll
    float scrollZ = uScroll * 36.0;
    pos.z = mod(pos.z - scrollZ + 20.0, 40.0) - 20.0;

    pos.x += uPointer.x * 0.5 * (0.5 + aScale * 0.5);
    pos.y += uPointer.y * 0.35 * (0.5 + aScale * 0.5);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (110.0 / max(-mvPosition.z, 0.8));
    gl_Position = projectionMatrix * mvPosition;

    float depthFade = smoothstep(-22.0, -2.0, mvPosition.z) * smoothstep(-0.2, -1.8, mvPosition.z);
    vAlpha = depthFade * (0.35 + 0.45 * sin(uTime * 0.8 + aPhase));
    vGoldTone = fract(aPhase * 0.618);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vGoldTone;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = pow(1.0 - dist * 2.0, 1.8);

    vec3 gold = vec3(0.788, 0.651, 0.420);
    vec3 deepGold = vec3(0.58, 0.45, 0.24);
    vec3 sand = vec3(0.85, 0.78, 0.68);
    vec3 color = mix(gold, deepGold, step(0.4, vGoldTone));

    gl_FragColor = vec4(color, soft * clamp(vAlpha, 0.08, 0.65));
  }
`;

function LuminousCameraController({
  scrollProgress,
  globalPointer,
  paused,
}: {
  scrollProgress: number;
  globalPointer: { x: number; y: number };
  paused: boolean;
}) {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 7));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    if (paused) return;
    const factor = Math.min(1, delta * 4.0);

    // Continuous video-like tracking shot as the user walks down the page
    const targetZ = 7.0 - Math.sin(scrollProgress * Math.PI) * 2.4;
    const targetY = (0.5 - scrollProgress) * 3.8 + globalPointer.y * 0.25;
    const targetX = Math.sin(scrollProgress * Math.PI * 2.0) * 1.4 + globalPointer.x * 0.35;

    currentPos.current.x = THREE.MathUtils.lerp(currentPos.current.x, targetX, factor);
    currentPos.current.y = THREE.MathUtils.lerp(currentPos.current.y, targetY, factor);
    currentPos.current.z = THREE.MathUtils.lerp(currentPos.current.z, targetZ, factor);

    camera.position.copy(currentPos.current);

    camera.rotation.z = THREE.MathUtils.lerp(
      camera.rotation.z,
      Math.sin(scrollProgress * Math.PI * 2.0) * 0.025 - globalPointer.x * 0.01,
      factor
    );

    const targetLookAt = new THREE.Vector3(
      Math.sin(scrollProgress * Math.PI) * 0.6 + globalPointer.x * 0.2,
      (0.5 - scrollProgress) * 3.2,
      -8
    );
    currentLookAt.current.lerp(targetLookAt, factor);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

function LuminousWorld({
  count,
  scrollProgress,
  globalPointer,
  paused,
}: {
  count: number;
  scrollProgress: number;
  globalPointer: { x: number; y: number };
  paused: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const sculpturesRef = useRef<THREE.Group>(null);

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 36 - 2;
      scales[i] = 0.6 + Math.random() * 1.5;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const uni = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    return { geometry: geo, uniforms: uni };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (paused) return;
    uniforms.uTime.value += Math.min(delta, 0.05);
    uniforms.uScroll.value = THREE.MathUtils.lerp(
      uniforms.uScroll.value,
      scrollProgress,
      0.08
    );
    uniforms.uPointer.value.lerp(
      new THREE.Vector2(globalPointer.x, globalPointer.y),
      0.06
    );

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.04;
      ringARef.current.rotation.x = 1.1 + scrollProgress * 0.5;
      ringARef.current.position.y = -scrollProgress * 5.0;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.03;
      ringBRef.current.position.y = -scrollProgress * 7.0 + 2.0;
    }
    if (sculpturesRef.current) {
      sculpturesRef.current.rotation.y = scrollProgress * 0.4 + uniforms.uTime.value * 0.02;
    }
  });

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} color="#FFFFFF" />

      {/* Atmospheric Golden Dust Field */}
      <points ref={pointsRef} geometry={geometry}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </points>

      {/* Elegant Champagne Light Halos in Depth */}
      <mesh ref={ringARef} position={[0, 0, -8]}>
        <torusGeometry args={[6.5, 0.016, 16, 120]} />
        <meshBasicMaterial color="#C9A66B" transparent opacity={0.22} />
      </mesh>
      <mesh ref={ringBRef} position={[0, -1, -14]}>
        <torusGeometry args={[9.2, 0.014, 16, 140]} />
        <meshBasicMaterial color="#DFC596" transparent opacity={0.16} />
      </mesh>

      {/* Floating Modern Pearlescent Sculptures */}
      <group ref={sculpturesRef}>
        <mesh position={[-7.0, -1.5, -10]} rotation={[0.4, 0.5, 0.2]}>
          <octahedronGeometry args={[1.3, 0]} />
          <meshStandardMaterial color="#C9A66B" wireframe transparent opacity={0.22} />
        </mesh>
        <mesh position={[7.5, 2.5, -15]} rotation={[0.5, -0.3, 0.4]}>
          <icosahedronGeometry args={[1.7, 0]} />
          <meshStandardMaterial color="#BCA888" wireframe transparent opacity={0.18} />
        </mesh>
        <mesh position={[-8.2, 6.0, -22]} rotation={[-0.4, 0.6, -0.2]}>
          <dodecahedronGeometry args={[2.2, 0]} />
          <meshStandardMaterial color="#DFC596" wireframe transparent opacity={0.15} />
        </mesh>
      </group>
    </>
  );
}

export default function AmbientUniverseCanvas() {
  const { scrollProgress, webglSupported, qualityTier, reducedMotion, globalPointer } =
    useExperience();
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  if (!webglSupported || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-alabaster"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 18%, rgba(201,166,107,0.08), transparent 50%), radial-gradient(circle at 82% 80%, rgba(223,197,150,0.06), transparent 55%)',
        }}
      />
    );
  }

  const particleCount = qualityTier === 'high' ? 320 : qualityTier === 'medium' ? 160 : 80;
  const maxDpr: [number, number] = qualityTier === 'high' ? [1, 1.75] : [1, 1.25];

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      {/* Luminous Pearl Alabaster Background */}
      <div className="absolute inset-0 bg-[#FBF9F5]" />
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(255,255,255,0.9) 0%, rgba(251,249,245,0.7) 60%, rgba(243,239,232,0.9) 100%)',
        }}
      />
      <Canvas
        dpr={maxDpr}
        camera={{ position: [0, 0, 7], fov: 50, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={tabHidden ? 'never' : 'always'}
      >
        <LuminousCameraController
          scrollProgress={scrollProgress}
          globalPointer={globalPointer}
          paused={tabHidden}
        />
        <LuminousWorld
          count={particleCount}
          scrollProgress={scrollProgress}
          globalPointer={globalPointer}
          paused={tabHidden}
        />
      </Canvas>
    </div>
  );
}

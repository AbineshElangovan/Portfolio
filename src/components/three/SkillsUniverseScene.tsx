'use client';

import React, { useRef, useMemo, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Billboard, Text, RoundedBox } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { RotateCcw, Orbit as OrbitIcon, Sparkles } from 'lucide-react';
import { SkillNode, SkillCategoryId } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';

interface OrbitRingConfig {
  id: string;
  radius: number;
  rotation: [number, number, number];
  speed: number;
  skillIds: string[];
}

const ORBIT_CONFIGS: OrbitRingConfig[] = [
  {
    id: 'orbit-core',
    radius: 2.8,
    rotation: [0.32, 0, 0.12],
    speed: 0.22,
    skillIds: ['nextjs', 'typescript', 'react', 'tailwind'],
  },
  {
    id: 'orbit-commerce',
    radius: 4.2,
    rotation: [-0.28, 0.22, -0.16],
    speed: -0.17,
    skillIds: ['shopify', 'graphql', 'javascript', 'htmlcss'],
  },
  {
    id: 'orbit-data',
    radius: 5.6,
    rotation: [0.22, -0.32, 0.18],
    speed: 0.14,
    skillIds: ['prisma', 'postgresql', 'python', 'sql'],
  },
];

function OrbitingSkillNode({
  skill,
  angle,
  radius,
  isSelected,
  matchesCategory,
  onSelect,
}: {
  skill: SkillNode;
  angle: number;
  radius: number;
  isSelected: boolean;
  matchesCategory: boolean;
  onSelect: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const y = Math.sin(angle * 2.5) * 0.18;

  const nodeColor = isSelected
    ? '#C9A66B'
    : skill.accent === 'gold'
    ? '#C9A66B'
    : skill.accent === 'platinum'
    ? '#9AA2B1'
    : '#BCA888';

  const pillWidth = Math.max(0.85, skill.name.length * 0.11 + 0.35);

  return (
    <group position={[x, y, z]}>
      {/* 3D Gem Anchor */}
      <mesh
        scale={isSelected ? 1.5 : hovered ? 1.3 : matchesCategory ? 1.05 : 0.75}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(skill.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
      >
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color={nodeColor}
          emissive={isSelected ? '#C9A66B' : hovered ? '#DFC596' : '#000000'}
          emissiveIntensity={isSelected ? 0.75 : hovered ? 0.4 : 0}
          roughness={0.25}
          metalness={0.85}
          transparent
          opacity={matchesCategory ? 1 : 0.35}
        />
      </mesh>

      {/* Slender Vertical Connector Pin */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.28, 8]} />
        <meshBasicMaterial
          color="#C9A66B"
          transparent
          opacity={isSelected ? 0.9 : matchesCategory ? 0.45 : 0.15}
        />
      </mesh>

      {/* Pure WebGL Billboard Label (100% immune to React 19 unmount race conditions) */}
      <Billboard
        position={[0, 0.44, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(skill.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
      >
        {/* Luxury Rounded Capsule Pill */}
        <RoundedBox
          args={[pillWidth, 0.34, 0.02]}
          radius={0.12}
          smoothness={4}
          position={[0, 0, -0.015]}
        >
          <meshStandardMaterial
            color={isSelected ? '#8D6E3B' : hovered ? '#F5EFE6' : '#FFFFFF'}
            emissive={isSelected ? '#C9A66B' : hovered ? '#DFC596' : '#000000'}
            emissiveIntensity={isSelected ? 0.3 : hovered ? 0.15 : 0}
            roughness={0.2}
            metalness={0.15}
            transparent
            opacity={isSelected ? 1 : matchesCategory ? 0.95 : 0.45}
          />
        </RoundedBox>

        {/* Status Dot */}
        <mesh position={[-pillWidth / 2 + 0.16, 0, 0.01]}>
          <circleGeometry args={[0.035, 16]} />
          <meshBasicMaterial
            color={isSelected ? '#FFFFFF' : matchesCategory ? '#C9A66B' : '#94A3B8'}
          />
        </mesh>

        {/* Text */}
        <Text
          position={[0.06, 0, 0.01]}
          fontSize={0.15}
          color={isSelected ? '#FFFFFF' : matchesCategory ? '#1A1D23' : '#64748B'}
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          {skill.name}
        </Text>
      </Billboard>
    </group>
  );
}

function OrbitTrack({
  config,
  skills,
  activeCategory,
  selectedSkillId,
  onSelect,
}: {
  config: OrbitRingConfig;
  skills: SkillNode[];
  activeCategory: SkillCategoryId;
  selectedSkillId: string;
  onSelect: (id: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const ringSkills = useMemo(() => {
    return config.skillIds
      .map((id) => skills.find((s) => s.id === id))
      .filter((s): s is SkillNode => Boolean(s));
  }, [config.skillIds, skills]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * config.speed;
    }
  });

  return (
    <group rotation={config.rotation}>
      {/* Golden Orbital Torus Track */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[config.radius, 0.012, 16, 140]} />
        <meshStandardMaterial
          color="#C9A66B"
          metalness={0.9}
          roughness={0.25}
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Counter-rotating or forward-rotating skills group */}
      <group ref={groupRef}>
        {ringSkills.map((skill, index) => {
          const angle = (index / ringSkills.length) * Math.PI * 2;
          const isSelected = selectedSkillId === skill.id;
          const matchesCategory =
            activeCategory === 'all' || skill.category === activeCategory;

          return (
            <OrbitingSkillNode
              key={skill.id}
              skill={skill}
              angle={angle}
              radius={config.radius}
              isSelected={isSelected}
              matchesCategory={matchesCategory}
              onSelect={onSelect}
            />
          );
        })}
      </group>
    </group>
  );
}

function GalaxyScene({
  skills,
  activeCategory,
  selectedSkillId,
  onSelect,
}: {
  skills: SkillNode[];
  activeCategory: SkillCategoryId;
  selectedSkillId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      <ambientLight intensity={1.35} />
      <directionalLight position={[5, 8, 6]} intensity={1.5} color="#FFFFFF" />
      <directionalLight position={[-5, -4, -4]} intensity={0.7} color="#F5EFE6" />
      <pointLight position={[0, 0, 0]} intensity={2.6} color="#C9A66B" distance={15} />

      {/* Radiant Central Galaxy Core */}
      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.2}>
        <group>
          {/* Outer Wireframe Icosahedron */}
          <mesh>
            <icosahedronGeometry args={[0.85, 0]} />
            <meshStandardMaterial
              color="#C9A66B"
              metalness={0.9}
              roughness={0.2}
              wireframe
            />
          </mesh>
          {/* Inner Glowing Core Sphere */}
          <mesh>
            <sphereGeometry args={[0.45, 32, 32]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#F5E8D0"
              emissiveIntensity={0.6}
              roughness={0.15}
              metalness={0.1}
            />
          </mesh>
          {/* Central Halo Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.05, 1.12, 64]} />
            <meshBasicMaterial color="#C9A66B" transparent opacity={0.4} side={THREE.DoubleSide} />
          </mesh>
          {/* Central Monogram Tag */}
          <Billboard position={[0, 0.72, 0]}>
            <RoundedBox args={[1.5, 0.32, 0.02]} radius={0.12} smoothness={4} position={[0, 0, -0.015]}>
              <meshStandardMaterial
                color="#FFFFFF"
                roughness={0.2}
                transparent
                opacity={0.92}
              />
            </RoundedBox>
            <Text
              position={[0, 0, 0.01]}
              fontSize={0.12}
              color="#8D6E3B"
              anchorX="center"
              anchorY="middle"
              fontWeight="bold"
              letterSpacing={0.1}
            >
              GALAXY CORE
            </Text>
          </Billboard>
        </group>
      </Float>

      {/* 4 Concentric Galaxy Orbits with Real Continuous Rotation */}
      {ORBIT_CONFIGS.map((config) => (
        <OrbitTrack
          key={config.id}
          config={config}
          skills={skills}
          activeCategory={activeCategory}
          selectedSkillId={selectedSkillId}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

export default function SkillsUniverseScene({
  skills,
  activeCategory,
  selectedSkillId,
  onSelect,
}: {
  skills: SkillNode[];
  activeCategory: SkillCategoryId;
  selectedSkillId: string;
  onSelect: (id: string) => void;
}) {
  const { webglSupported, reducedMotion, qualityTier, setCursor, resetCursor } =
    useExperience();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  if (!webglSupported || reducedMotion) {
    return null;
  }

  return (
    <div
      onMouseEnter={() => setCursor('drag', 'ORBIT')}
      onMouseLeave={resetCursor}
      className="relative w-full h-[400px] sm:h-[480px] rounded-3xl bg-gradient-to-b from-white via-porcelain to-alabaster border border-sand shadow-pearl-lg overflow-hidden cursor-grab active:cursor-grabbing select-none"
    >
      <Canvas
        dpr={qualityTier === 'high' ? [1, 1.75] : [1, 1.25]}
        camera={{ position: [0, 5.2, 9.8], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <React.Suspense fallback={null}>
          <GalaxyScene
            skills={skills}
            activeCategory={activeCategory}
            selectedSkillId={selectedSkillId}
            onSelect={onSelect}
          />
          <OrbitControls
            ref={controlsRef}
            enableZoom={true}
            minDistance={5}
            maxDistance={14}
            enablePan={false}
            autoRotate={autoRotate}
            autoRotateSpeed={0.45}
            dampingFactor={0.08}
            maxPolarAngle={Math.PI * 0.72}
            minPolarAngle={Math.PI * 0.22}
          />
        </React.Suspense>
      </Canvas>

      {/* Top Header Capsule Bar */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-sand shadow-pearl-sm text-titanium font-semibold backdrop-blur-md">
          <OrbitIcon size={13} className="text-champagne-deep animate-spin" style={{ animationDuration: '8s' }} />
          <span>3D Skills Galaxy &bull; Continuous Orbital Rotation</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className="px-3 py-1.5 rounded-full bg-white/90 border border-sand shadow-pearl-sm text-slate-dark hover:border-champagne hover:text-champagne-deep transition-colors backdrop-blur-md text-[11px]"
            title="Toggle Galaxy auto-rotation"
          >
            {autoRotate ? 'Pause Orbit' : 'Resume Orbit'}
          </button>
          <button
            type="button"
            onClick={handleResetCamera}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-champagne/40 shadow-pearl-sm text-champagne-deep font-semibold hover:bg-champagne/15 transition-colors backdrop-blur-md text-[11px]"
            title="Reset Camera Angle"
          >
            <RotateCcw size={12} />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-muted">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-sand/70 backdrop-blur-sm shadow-xs">
          <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
          <span>Drag in any direction to explore 3D orbital space</span>
        </div>
        <span className="hidden sm:inline-block text-[11px] text-champagne-deep font-semibold">
          Click any skill to inspect details below
        </span>
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, useTexture } from '@react-three/drei';
import Image from 'next/image';
import { ProjectCaseStudy } from '@/data/portfolioData';
import { useExperience } from '@/context/ExperienceContext';

function DeviceModel({
  project,
  dragRot,
  isHovered,
}: {
  project: ProjectCaseStudy;
  dragRot: { x: number; y: number };
  isHovered: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useTexture(project.screenshots[0].src);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  }, [texture]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetY = dragRot.y + state.pointer.x * 0.2;
    const targetX = dragRot.x - state.pointer.y * 0.12;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.08
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.08
    );

    const targetZ = isHovered ? 0.35 : 0;
    const targetScale = isHovered ? 1.05 : 1.0;
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      0.08
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.08)
    );
  });

  const style = project.presentationStyle;

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#F5F2EB" />
      <pointLight position={[-4, 2, 4]} intensity={1.8} color="#C9A66B" />
      <pointLight position={[3, -3, 2]} intensity={0.9} color="#B8C0CC" />

      <group ref={groupRef}>
        <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.18}>
          {style === 'ultrawide-monitor' && (
            <group>
              {/* Monitor Chassis */}
              <RoundedBox args={[4.4, 2.55, 0.14]} radius={0.06} smoothness={4}>
                <meshStandardMaterial color="#121417" metalness={0.88} roughness={0.26} />
              </RoundedBox>
              {/* Champagne Gold Trim */}
              <RoundedBox args={[4.46, 2.61, 0.08]} radius={0.06} position={[0, 0, -0.02]}>
                <meshStandardMaterial color="#C9A66B" metalness={0.92} roughness={0.22} />
              </RoundedBox>
              {/* Display Surface */}
              <mesh position={[0, 0, 0.075]}>
                <planeGeometry args={[4.16, 2.34]} />
                <meshBasicMaterial map={texture} />
              </mesh>
              {/* Stand Neck & Pedestal */}
              <mesh position={[0, -1.6, -0.08]}>
                <boxGeometry args={[0.24, 0.8, 0.14]} />
                <meshStandardMaterial color="#8A94A3" metalness={0.9} roughness={0.25} />
              </mesh>
              <RoundedBox args={[1.6, 0.08, 0.85]} radius={0.03} position={[0, -2.02, 0.08]}>
                <meshStandardMaterial color="#151719" metalness={0.85} roughness={0.25} />
              </RoundedBox>
            </group>
          )}

          {style === 'dual-workstation' && (
            <group>
              {/* Primary Display */}
              <group position={[-0.35, 0.05, 0]} rotation={[0, 0.08, 0]}>
                <RoundedBox args={[3.7, 2.2, 0.12]} radius={0.05}>
                  <meshStandardMaterial color="#151719" metalness={0.86} roughness={0.25} />
                </RoundedBox>
                <mesh position={[0, 0, 0.065]}>
                  <planeGeometry args={[3.5, 2.02]} />
                  <meshBasicMaterial map={texture} />
                </mesh>
              </group>
              {/* Secondary Angled Telemetry Wing */}
              <group position={[1.95, -0.08, 0.36]} rotation={[0, -0.38, 0]}>
                <RoundedBox args={[1.25, 1.9, 0.09]} radius={0.04}>
                  <meshStandardMaterial color="#101216" metalness={0.88} roughness={0.24} />
                </RoundedBox>
                <mesh position={[0, 0, 0.05]}>
                  <planeGeometry args={[1.1, 1.72]} />
                  <meshStandardMaterial color="#1C1F23" emissive="#C9A66B" emissiveIntensity={0.18} />
                </mesh>
                <mesh position={[0, 0.55, 0.06]}>
                  <boxGeometry args={[0.8, 0.08, 0.01]} />
                  <meshBasicMaterial color="#C9A66B" />
                </mesh>
                <mesh position={[0, 0.2, 0.06]}>
                  <boxGeometry args={[0.8, 0.35, 0.01]} />
                  <meshBasicMaterial color="#272A30" />
                </mesh>
              </group>
            </group>
          )}

          {style === 'architectural-tablet' && (
            <group rotation={[-0.08, 0.06, 0]}>
              <RoundedBox args={[3.7, 2.45, 0.1]} radius={0.1}>
                <meshStandardMaterial color="#1C1F23" metalness={0.9} roughness={0.2} />
              </RoundedBox>
              <mesh position={[0, 0, 0.055]}>
                <planeGeometry args={[3.45, 2.22]} />
                <meshBasicMaterial map={texture} />
              </mesh>
              {/* Atmospheric Halo Ring */}
              <mesh position={[0, 0, -0.25]} rotation={[0.4, 0.2, 0]}>
                <torusGeometry args={[2.35, 0.018, 12, 96]} />
                <meshStandardMaterial color="#C9A66B" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          )}

          {style === 'obsidian-kiosk' && (
            <group>
              <RoundedBox args={[3.8, 2.35, 0.14]} radius={0.06}>
                <meshStandardMaterial color="#151719" metalness={0.9} roughness={0.22} />
              </RoundedBox>
              <mesh position={[0, 0, 0.075]}>
                <planeGeometry args={[3.6, 2.15]} />
                <meshBasicMaterial map={texture} />
              </mesh>
              {/* Floating Luxury FinTech Card */}
              <group position={[1.85, -0.9, 0.48]} rotation={[0.15, -0.35, 0.08]}>
                <RoundedBox args={[1.3, 0.82, 0.04]} radius={0.05}>
                  <meshStandardMaterial color="#C9A66B" metalness={0.92} roughness={0.18} />
                </RoundedBox>
                <mesh position={[-0.36, 0.1, 0.025]}>
                  <boxGeometry args={[0.24, 0.18, 0.01]} />
                  <meshStandardMaterial color="#F5F2EB" metalness={0.8} roughness={0.2} />
                </mesh>
              </group>
            </group>
          )}
        </Float>

        {/* Museum Floor Reflection Disc */}
        <mesh position={[0, -2.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 2.45, 64]} />
          <meshBasicMaterial color="#C9A66B" transparent opacity={0.14} />
        </mesh>
      </group>
    </>
  );
}

export default function ProjectShowroomCanvas({
  project,
  onInspect,
}: {
  project: ProjectCaseStudy;
  onInspect: () => void;
}) {
  const { webglSupported, reducedMotion, qualityTier, setCursor, resetCursor } =
    useExperience();
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragRot, setDragRot] = useState({ x: 0.04, y: -0.14 });
  const dragStartRef = useRef<{
    x: number;
    y: number;
    rotX: number;
    rotY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    setDragRot({ x: 0.04, y: -0.14 });
  }, [project.id]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setCursor('drag', 'ROTATE');
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: dragRot.x,
      rotY: dragRot.y,
      moved: false,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }
    setDragRot({
      y: THREE.MathUtils.clamp(dragStartRef.current.rotY + dx * 0.006, -0.75, 0.75),
      x: THREE.MathUtils.clamp(dragStartRef.current.rotX + dy * 0.005, -0.35, 0.35),
    });
  };

  const handlePointerUp = () => {
    const wasClick = dragStartRef.current && !dragStartRef.current.moved;
    setIsDragging(false);
    dragStartRef.current = null;
    if (wasClick) {
      onInspect();
    } else {
      setCursor('drag', 'DRAG 3D');
    }
  };

  if (!webglSupported || reducedMotion) {
    return (
      <button
        type="button"
        onClick={onInspect}
        className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-champagne/30 bg-charcoal group text-left"
      >
        <Image
          src={project.screenshots[0].src}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 1024px) 95vw, 60vw"
        />
      </button>
    );
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        setIsHovered(true);
        setCursor('drag', 'DRAG / OPEN');
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsDragging(false);
        resetCursor();
      }}
      className={`relative w-full h-[320px] sm:h-[430px] lg:h-[480px] rounded-3xl luxury-surface overflow-hidden touch-none select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      aria-label={`Interactive 3D display for ${project.title}. Drag to rotate or click to open case study.`}
    >
      <Canvas
        dpr={qualityTier === 'high' ? [1, 1.75] : [1, 1.25]}
        camera={{ position: [0, 0.15, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <React.Suspense fallback={null}>
          <DeviceModel project={project} dragRot={dragRot} isHovered={isHovered} />
        </React.Suspense>
      </Canvas>

      <div className="pointer-events-none absolute top-4 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]">
        <span className="px-3 py-1 rounded-full bg-obsidian/80 border border-ivory/10 text-champagne-light">
          {project.code} &bull; {project.category}
        </span>
        <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-obsidian/80 border border-ivory/10 text-silver">
          Drag to Rotate &bull; Click to Open Case Study
        </span>
      </div>
    </div>
  );
}

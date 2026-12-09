'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useExperience } from '@/context/ExperienceContext';

export default function ScrollWalkingCharacterScene() {
  const { setCursor, resetCursor, reducedMotion } = useExperience();

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({ x: 0, y: 0, shiftX: 0, shiftY: 0 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay fallback handled silently by browser attributes
      });
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      x: nx * 6,
      y: -ny * 4,
      shiftX: nx * 8,
      shiftY: ny * 5,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0, shiftX: 0, shiftY: 0 });
    resetCursor();
  };

  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] mx-auto select-none flex flex-col items-center justify-center">
      {/* Subtle Warm Ivory & Champagne Aura Behind Figure */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 top-10 bottom-12 rounded-full bg-gradient-to-b from-champagne/15 via-sand/25 to-transparent blur-3xl pointer-events-none"
      />

      {/* Borderless Interactive 3D Character Stage */}
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onMouseEnter={() => setCursor('pointer', 'ABINESH')}
        onPointerLeave={handlePointerLeave}
        animate={{
          rotateY: tilt.x,
          rotateX: tilt.y,
          x: tilt.shiftX,
          y: tilt.shiftY,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
        className="relative w-full aspect-[9/16] max-h-[540px] sm:max-h-[600px] flex items-center justify-center"
        aria-label="Animated 3D character of Abinesh Elangovan walking continuously"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-contain pointer-events-none drop-shadow-[0_18px_28px_rgba(27,32,39,0.14)]"
        >
          <source src="/videos/walking-character.webm?v=2" type="video/webm" />
          <source src="/videos/walking-character.mp4?v=2" type="video/mp4" />
        </video>

        {/* Realistic Ground Contact Shadow */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: -tilt.shiftX * 0.6,
            scaleX: 1 + Math.abs(tilt.x) * 0.01,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-[54%] h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(27,32,39,0.22)_0%,rgba(27,32,39,0.08)_48%,transparent_75%)] blur-[3px]"
        />
      </motion.div>
    </div>
  );
}

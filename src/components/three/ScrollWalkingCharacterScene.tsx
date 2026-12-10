'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { useExperience } from '@/context/ExperienceContext';

// Persists across component re-renders/scrolls/resizes within the same page load
let introCompletedThisLoad = false;

const IDLE_START_TIME = 5.0;

export default function ScrollWalkingCharacterScene() {
  const { setCursor, resetCursor, reducedMotion } = useExperience();

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, shiftX: 0, shiftY: 0 });

  const loopIdleSegment = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    introCompletedThisLoad = true;
    video.currentTime = IDLE_START_TIME;
    if (video.paused) {
      video.play().catch(() => setVideoFailed(true));
    }
  }, []);

  useEffect(() => {
    if (reducedMotion || videoFailed) return;
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const startPlayback = () => {
      if (introCompletedThisLoad) {
        video.currentTime = IDLE_START_TIME;
      }
      video.play().catch(() => {
        setVideoFailed(true);
      });
    };

    if (video.readyState >= 1) {
      startPlayback();
    } else {
      video.addEventListener('loadedmetadata', startPlayback, { once: true });
      return () => video.removeEventListener('loadedmetadata', startPlayback);
    }
  }, [reducedMotion, videoFailed]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!introCompletedThisLoad && video.currentTime >= IDLE_START_TIME) {
      introCompletedThisLoad = true;
    }

    // Seamlessly jump back to the 5.0s keyframe right before the 10s end
    if (video.duration && video.currentTime >= video.duration - 0.08) {
      loopIdleSegment();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      x: nx * 5,
      y: -ny * 3.5,
      shiftX: nx * 6,
      shiftY: ny * 4,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0, shiftX: 0, shiftY: 0 });
    resetCursor();
  };

  const showStaticFallback = reducedMotion || videoFailed;

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] mx-auto select-none flex flex-col items-center justify-center">
      {/* Subtle Warm Ivory & Champagne Aura Behind Figure */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 top-10 bottom-12 rounded-full bg-gradient-to-b from-champagne/15 via-sand/25 to-transparent blur-3xl pointer-events-none"
      />

      {/* Borderless Interactive Character Stage (Strict 9:16 Aspect Ratio) */}
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onMouseEnter={() => setCursor('pointer', 'ABINESH')}
        onPointerLeave={handlePointerLeave}
        animate={
          reducedMotion
            ? undefined
            : {
                rotateY: tilt.x,
                rotateX: tilt.y,
                x: tilt.shiftX,
                y: tilt.shiftY,
              }
        }
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
        className="relative w-full aspect-[9/16] max-h-[540px] sm:max-h-[600px] flex items-center justify-center"
        aria-label="Abinesh Elangovan animated digital avatar"
      >
        {showStaticFallback ? (
          <img
            src="/images/character-idle.png"
            alt="Abinesh Elangovan — Full Stack & Shopify Developer"
            className="relative z-10 w-full h-full object-contain pointer-events-none select-none"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={loopIdleSegment}
            onError={() => setVideoFailed(true)}
            className="relative z-10 w-full h-full object-contain pointer-events-none select-none"
          >
            <source src="/videos/character-full.webm" type="video/webm" />
            <source src="/videos/character-full.mp4" type="video/mp4" />
          </video>
        )}
      </motion.div>
    </div>
  );
}

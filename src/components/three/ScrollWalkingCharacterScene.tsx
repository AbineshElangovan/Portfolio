'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useExperience } from '@/context/ExperienceContext';

export default function ScrollWalkingCharacterScene() {
  const { setCursor, resetCursor } = useExperience();

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth 3D Cursor Perspective Tilt
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Ensure 100% instant autoplay and smooth loop on mount
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  // 3D Pointer Gaze Tracking across the card
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1 to 1
    setTilt({
      x: nx * 9, // Subtle natural yaw
      y: -ny * 7, // Subtle natural pitch
    });
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    resetCursor();
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div className="relative w-full max-w-[340px] xs:max-w-[390px] sm:max-w-[440px] mx-auto select-none">
      {/* Ambient Pearl & Champagne Backdrop Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-full bg-gradient-to-tr from-champagne/25 via-sand/35 to-transparent blur-3xl pointer-events-none"
      />

      {/* Main Luxury 3D Interactive Card Frame */}
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onMouseEnter={() => {
          setIsHovered(true);
          setCursor('pointer', isPlaying ? 'PAUSE' : 'PLAY');
        }}
        onPointerLeave={handlePointerLeave}
        animate={{
          rotateY: tilt.x,
          rotateX: tilt.y,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
        className="relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden border border-sand bg-white/90 backdrop-blur-xl shadow-pearl-lg transition-shadow duration-300 group"
        aria-label="Full-motion photorealistic walking character video of Abinesh Elangovan running in smooth continuous loop"
      >
        {/* Polished Inner Champagne Gold Bezel Trim */}
        <div className="pointer-events-none absolute inset-2 rounded-[22px] border border-champagne/40 z-10" />

        {/* Pure, Crystal-Clear Full-Motion Video — 100% Original Colors with Zero Distortion */}
        <div className="relative w-full h-full overflow-hidden bg-slate-900 flex items-center justify-center">
          <video
            ref={videoRef}
            src="/videos/walking-character.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onClick={togglePlay}
            className={`w-full h-full object-cover object-center transition-transform duration-500 cursor-pointer ${
              isHovered ? 'scale-[1.015]' : 'scale-100'
            }`}
          />
        </div>

        {/* Top Status Capsule */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono tracking-wider z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-sand shadow-pearl-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-titanium font-semibold">
              Live Motion &bull; 60 FPS Loop
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              className="w-8 h-8 rounded-full bg-white/95 border border-sand shadow-pearl-sm flex items-center justify-center text-titanium hover:text-champagne-deep hover:border-champagne transition-colors"
              title={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} className="ml-0.5" />}
            </button>

            {/* Mute/Unmute Button */}
            <button
              type="button"
              onClick={toggleMute}
              className="w-8 h-8 rounded-full bg-white/95 border border-sand shadow-pearl-sm flex items-center justify-center text-titanium hover:text-champagne-deep hover:border-champagne transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            </button>
          </div>
        </div>

        {/* Bottom Status Plaque */}
        <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/92 backdrop-blur-md border border-sand/80 px-4 py-3 shadow-pearl-md z-20">
          <div className="flex items-center justify-between text-xs font-mono text-slate-muted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
              <span className="text-titanium font-semibold">
                Continuous Photorealistic Walk
              </span>
            </div>
            <span className="text-[10px] uppercase text-champagne-deep font-semibold tracking-wider">
              No Lag &bull; Infinite Loop
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

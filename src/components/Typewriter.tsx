'use client';

import React, { useState, useEffect } from 'react';
import { useExperience } from '@/context/ExperienceContext';

interface TypewriterProps {
  words: string[];
  typeSpeed?: number;
  backSpeed?: number;
  delay?: number;
  className?: string;
}

export default function Typewriter({
  words,
  typeSpeed = 85,
  backSpeed = 50,
  delay = 1700,
  className = '',
}: TypewriterProps) {
  const { reducedMotion } = useExperience();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || words.length === 0) return;
    const fullText = words[currentWordIndex];

    let timer: ReturnType<typeof setTimeout>;

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, backSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, typeSpeed);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typeSpeed, backSpeed, delay, reducedMotion]);

  if (reducedMotion) {
    return <span className={`text-titanium font-bold ${className}`}>{words[0]}</span>;
  }

  return (
    <span className={`text-titanium font-bold ${className}`}>
      {currentText}
      <span className="animate-pulse text-champagne-deep font-black ml-0.5">|</span>
    </span>
  );
}

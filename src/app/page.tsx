'use client';

import dynamic from 'next/dynamic';
import { ExperienceProvider } from '@/context/ExperienceContext';
import CinematicIntro from '@/components/CinematicIntro';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ResumeSection from '@/components/ResumeSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const SmoothScrollProvider = dynamic(
  () => import('@/components/SmoothScrollProvider'),
  { ssr: false }
);

const CustomCursor = dynamic(
  () => import('@/components/CustomCursor'),
  { ssr: false }
);

const AmbientUniverseCanvas = dynamic(
  () => import('@/components/three/AmbientUniverseCanvas'),
  { ssr: false }
);

const SkillsSection = dynamic(
  () => import('@/components/SkillsSection'),
  { ssr: false }
);

const BackToTop = dynamic(
  () => import('@/components/BackToTop'),
  { ssr: false }
);

export default function Home() {
  return (
    <ExperienceProvider>
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#FBF9F5] text-titanium overflow-x-hidden selection:bg-champagne/25 selection:text-titanium">
          <AmbientUniverseCanvas />
          <CustomCursor />
          <CinematicIntro />
          <BackToTop />

          <div className="relative z-10">
            <Navbar />
            <main>
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <ExperienceSection />
              <ResumeSection />
              <ContactSection />
            </main>
            <Footer />
          </div>
        </div>
      </SmoothScrollProvider>
    </ExperienceProvider>
  );
}

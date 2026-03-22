'use client';

import { useState, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_MODES, type HeroMode } from '@/lib/constants';
import HeroModeSwitcher from './HeroModeSwitcher';

const LiquidInferno = dynamic(() => import('@/components/3d/LiquidInferno'), { ssr: false });
const DragonsBreath = dynamic(() => import('@/components/3d/DragonsBreath'), { ssr: false });
const TheDrip = dynamic(() => import('@/components/3d/TheDrip'), { ssr: false });
const VolcanicEruption = dynamic(() => import('@/components/3d/VolcanicEruption'), { ssr: false });

const SCENE_MAP: Record<HeroMode, React.ComponentType> = {
  liquid: LiquidInferno,
  dragon: DragonsBreath,
  drip: TheDrip,
  volcano: VolcanicEruption,
};

const SCENE_BG: Record<HeroMode, string> = {
  liquid: 'radial-gradient(ellipse at center, #1A0A00 0%, #0D0500 70%)',
  dragon: 'radial-gradient(ellipse at center, #1A0500 0%, #0D0500 70%)',
  drip: 'radial-gradient(ellipse at center, #3D2800 0%, #0D0500 70%)',
  volcano: 'radial-gradient(ellipse at center, #1A0800 0%, #0D0500 70%)',
};

function CanvasLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-[var(--color-dragon-orange)] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function HeroSection() {
  const [activeMode, setActiveMode] = useState<HeroMode>('liquid');
  const ActiveScene = SCENE_MAP[activeMode];

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{ background: SCENE_BG[activeMode] }}
        transition={{ duration: 1 }}
      />

      <div className="absolute inset-0 noise-overlay" />

      <div className="absolute inset-0 z-10">
        <Suspense fallback={<CanvasLoader />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <ActiveScene />
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </div>

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter">
            <span className="block text-gradient-fire" style={{ fontFamily: "'Unbounded', sans-serif" }}>
              DRAGON
            </span>
            <span className="block text-[var(--color-dragon-cream)]" style={{ fontFamily: "'Unbounded', sans-serif", textShadow: '0 0 60px rgba(227, 30, 0, 0.4)' }}>
              BLOOD
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-6 text-sm sm:text-base md:text-lg text-[var(--color-dragon-cream)] opacity-70 tracking-widest uppercase"
            style={{ fontFamily: "'Unbounded', sans-serif" }}
          >
            Аджика, рождённая в огне
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10 flex gap-4 pointer-events-auto"
        >
          <a
            href="/catalog"
            className="px-8 py-4 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform glow-orange"
          >
            Каталог
          </a>
          <a
            href="#about"
            className="px-8 py-4 rounded-full glass text-[var(--color-dragon-cream)] font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Узнать больше
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
        <HeroModeSwitcher activeMode={activeMode} onModeChange={setActiveMode} />
      </div>

      <motion.div
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-dragon-cream)" strokeWidth="2" opacity="0.4">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}

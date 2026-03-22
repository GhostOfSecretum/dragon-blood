'use client';

import { motion } from 'framer-motion';
import { HERO_MODES, type HeroMode } from '@/lib/constants';

interface Props {
  activeMode: HeroMode;
  onModeChange: (mode: HeroMode) => void;
}

export default function HeroModeSwitcher({ activeMode, onModeChange }: Props) {
  return (
    <div className="glass-dark rounded-full px-2 py-2 flex items-center gap-1">
      {HERO_MODES.map((mode) => {
        const isActive = activeMode === mode.id;
        return (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={`relative px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
              isActive
                ? 'text-[var(--color-dragon-black)]'
                : 'text-[var(--color-dragon-cream)] opacity-60 hover:opacity-100'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="hero-mode-bg"
                className="absolute inset-0 rounded-full bg-gradient-fire"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
              <span>{mode.icon}</span>
              <span className="hidden sm:inline">{mode.name}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

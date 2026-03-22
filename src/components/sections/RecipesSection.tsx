'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RECIPES } from '@/lib/constants';

export default function RecipesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-dragon-orange)] to-transparent opacity-20" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-[0.3em]"
          >
            Вдохновение
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-6xl font-black text-gradient-fire"
          >
            Рецепты с Dragon Blood
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm text-[var(--color-dragon-cream)] opacity-40 max-w-lg mx-auto"
          >
            Откройте новые грани вкуса — наша аджика превращает любое блюдо в кулинарный шедевр
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RECIPES.map((recipe, i) => (
            <motion.div
              key={recipe.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              className="glass-card rounded-3xl p-8 hover:border-[rgba(255,184,0,0.2)] transition-all duration-500 group cursor-pointer hover:translate-y-[-4px]"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-fire flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-dragon-black)" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10" />
                  <path d="M15 2.5c1.5 2 3 5 3 9.5" />
                  <path d="M2 12h20" />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-[var(--color-dragon-cream)] group-hover:text-[var(--color-dragon-yellow)] transition-colors">
                {recipe.title}
              </h3>

              <p className="mt-3 text-sm text-[var(--color-dragon-cream)] opacity-40 leading-relaxed">
                {recipe.description}
              </p>

              <div className="mt-6 flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-xs text-[var(--color-dragon-cream)] opacity-40">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  {recipe.time}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[var(--color-dragon-cream)] opacity-40">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {recipe.difficulty}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

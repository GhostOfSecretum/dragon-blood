'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BRAND_STORY, STATS } from '@/lib/constants';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-dragon-orange)] to-transparent opacity-30" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-[0.3em]"
            >
              О бренде
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 text-4xl md:text-6xl font-black text-gradient-fire leading-tight"
            >
              {BRAND_STORY.title}
            </motion.h2>
            <div className="mt-8 space-y-5">
              {BRAND_STORY.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                  className="text-sm md:text-base text-[var(--color-dragon-cream)] opacity-60 leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>
            <motion.a
              href="/about"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="inline-flex items-center gap-2 mt-8 text-sm font-bold text-[var(--color-dragon-orange)] hover:text-[var(--color-dragon-yellow)] transition-colors group"
            >
              Подробнее о нас
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="glass-card rounded-2xl p-6 md:p-8 text-center hover:border-[var(--color-dragon-orange)] hover:border-opacity-30 transition-all group"
              >
                <div className="text-3xl md:text-5xl font-black text-gradient-fire">
                  {stat.value}
                  <span className="text-lg md:text-2xl">{stat.suffix}</span>
                </div>
                <div className="mt-2 text-xs md:text-sm text-[var(--color-dragon-cream)] opacity-50 group-hover:opacity-70 transition-opacity">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

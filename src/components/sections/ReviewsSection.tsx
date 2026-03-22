'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { REVIEWS } from '@/lib/constants';

export default function ReviewsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, var(--color-dragon-black) 0%, var(--color-dragon-dark) 100%)' }} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-[0.3em]"
          >
            Отзывы
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-6xl font-black text-gradient-fire"
          >
            Что говорят клиенты
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="glass-card rounded-3xl p-6 hover:border-[rgba(255,184,0,0.2)] transition-all duration-500"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="var(--color-dragon-yellow)" stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm text-[var(--color-dragon-cream)] opacity-60 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="mt-6 pt-4 border-t border-[rgba(255,184,0,0.05)]">
                <div className="font-bold text-sm text-[var(--color-dragon-cream)]">{review.name}</div>
                <div className="text-xs text-[var(--color-dragon-orange)] opacity-60 mt-1">{review.product}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(227,30,0,0.15) 0%, var(--color-dragon-black) 70%)' }} />

      <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-7xl font-black text-gradient-fire leading-tight"
        >
          Готовы попробовать?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="mt-6 text-base md:text-lg text-[var(--color-dragon-cream)] opacity-50 max-w-lg mx-auto"
        >
          Закажите Dragon Blood прямо сейчас и откройте для себя новый уровень вкуса. 
          Бесплатная доставка от 2000 ₽.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/catalog"
            className="px-10 py-5 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform glow-orange"
          >
            Перейти в каталог
          </Link>
          <Link
            href="/contacts"
            className="px-10 py-5 rounded-full glass text-[var(--color-dragon-cream)] font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Связаться с нами
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

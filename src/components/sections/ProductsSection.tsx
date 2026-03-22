'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PRODUCTS } from '@/lib/constants';
import Link from 'next/link';

function HeatMeter({ level, max }: { level: number; max: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-full transition-all ${
            i < level
              ? 'bg-gradient-fire shadow-[0_0_8px_rgba(255,107,0,0.5)]'
              : 'bg-[rgba(255,184,0,0.1)]'
          }`}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, index }: { product: typeof PRODUCTS[number]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/product/${product.id}`} className="block group">
        <div className="glass-card rounded-3xl overflow-hidden hover:border-[rgba(255,184,0,0.2)] transition-all duration-500 group-hover:translate-y-[-4px] group-hover:shadow-[0_8px_40px_rgba(255,107,0,0.15)]">
          <div
            className="relative h-56 flex items-center justify-center overflow-hidden"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${product.color}22, transparent 70%)`,
            }}
          >
            {product.badge && (
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] text-[10px] font-bold uppercase tracking-wider">
                {product.badge}
              </span>
            )}
            <div
              className="w-28 h-28 rounded-full opacity-30 blur-xl absolute"
              style={{ background: product.color }}
            />
            <div
              className="w-20 h-32 rounded-2xl relative transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
              style={{
                background: `linear-gradient(135deg, ${product.color}, ${product.color}88)`,
                boxShadow: `0 8px 32px ${product.color}44`,
              }}
            >
              <div className="absolute inset-2 rounded-xl border border-white/10 flex items-center justify-center">
                <span className="text-[10px] font-black text-white/80 text-center leading-tight px-1">
                  DRAGON<br />BLOOD
                </span>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[var(--color-dragon-cream)] group-hover:text-[var(--color-dragon-yellow)] transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-[var(--color-dragon-cream)] opacity-40 mt-1">
                  {product.subtitle}
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-gradient-fire">{product.price} ₽</div>
                <div className="text-[10px] text-[var(--color-dragon-cream)] opacity-30">{product.weight}</div>
              </div>
            </div>

            <p className="mt-4 text-xs text-[var(--color-dragon-cream)] opacity-40 leading-relaxed line-clamp-2">
              {product.description}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--color-dragon-cream)] opacity-30 uppercase tracking-wider">Острота</span>
                <HeatMeter level={product.heat} max={product.maxHeat} />
              </div>
              <div className="w-8 h-8 rounded-full glass flex items-center justify-center text-[var(--color-dragon-orange)] group-hover:bg-[var(--color-dragon-orange)] group-hover:text-[var(--color-dragon-black)] transition-all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProductsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, var(--color-dragon-dark) 0%, var(--color-dragon-black) 50%, var(--color-dragon-dark) 100%)' }} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-[0.3em]"
          >
            Коллекция
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-6xl font-black text-gradient-fire"
          >
            Наша продукция
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm text-[var(--color-dragon-cream)] opacity-40 max-w-md mx-auto"
          >
            5 уникальных вкусов для любого случая — от нежной золотой до экстремально острой
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass text-[var(--color-dragon-cream)] font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Смотреть весь каталог
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PRODUCTS } from '@/lib/constants';

function HeatMeter({ level, max }: { level: number; max: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className={`w-4 h-4 rounded-full ${
            i < level ? 'bg-gradient-fire shadow-[0_0_10px_rgba(255,107,0,0.5)]' : 'bg-[rgba(255,184,0,0.1)]'
          }`}
        />
      ))}
    </div>
  );
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="pt-28 pb-20 min-h-screen flex items-center justify-center" style={{ background: 'var(--color-dragon-black)' }}>
          <div className="text-center">
            <h1 className="text-4xl font-black text-gradient-fire">Продукт не найден</h1>
            <Link href="/catalog" className="mt-6 inline-block px-6 py-3 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] font-bold text-sm">
              Вернуться в каталог
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-screen" style={{ background: 'linear-gradient(180deg, var(--color-dragon-black) 0%, var(--color-dragon-dark) 100%)' }}>
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8"
          >
            <Link href="/catalog" className="inline-flex items-center gap-2 text-sm text-[var(--color-dragon-cream)] opacity-40 hover:opacity-100 transition-opacity">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Назад в каталог
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div
                className="aspect-square rounded-3xl flex items-center justify-center glass-card overflow-hidden"
                style={{ background: `radial-gradient(circle, ${product.color}15, transparent 70%)` }}
              >
                <div className="absolute w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ background: product.color }} />
                <motion.div
                  animate={{ rotate: [0, 2, -2, 0], y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-40 h-64 rounded-3xl relative"
                  style={{
                    background: `linear-gradient(135deg, ${product.color}, ${product.color}88)`,
                    boxShadow: `0 20px 60px ${product.color}44`,
                  }}
                >
                  <div className="absolute inset-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-2">
                    <span className="text-xs font-black text-white/60 tracking-widest">DRAGON</span>
                    <span className="text-lg font-black text-white/90">BLOOD</span>
                    <div className="w-12 h-px bg-white/20" />
                    <span className="text-[10px] font-bold text-white/50 uppercase tracking-wider">{product.subtitle}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {product.badge && (
                <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] text-xs font-bold uppercase tracking-wider mb-4">
                  {product.badge}
                </span>
              )}

              <h1 className="text-4xl md:text-6xl font-black text-gradient-fire">{product.name}</h1>
              <p className="text-lg text-[var(--color-dragon-cream)] opacity-40 mt-2">{product.subtitle}</p>

              <div className="mt-8 flex items-end gap-4">
                <span className="text-5xl font-black text-gradient-fire">{product.price} ₽</span>
                <span className="text-sm text-[var(--color-dragon-cream)] opacity-30 pb-2">{product.weight}</span>
              </div>

              <p className="mt-8 text-base text-[var(--color-dragon-cream)] opacity-50 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-8 flex items-center gap-4">
                <span className="text-sm font-bold text-[var(--color-dragon-cream)] opacity-60">Острота:</span>
                <HeatMeter level={product.heat} max={product.maxHeat} />
              </div>

              <div className="mt-8">
                <h3 className="text-sm font-bold text-[var(--color-dragon-orange)] uppercase tracking-wider mb-4">Состав</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing) => (
                    <span key={ing} className="px-4 py-2 rounded-full glass text-xs font-medium text-[var(--color-dragon-cream)] opacity-60">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button className="flex-1 py-4 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform glow-orange">
                  Добавить в корзину
                </button>
                <button className="py-4 px-6 rounded-full glass text-[var(--color-dragon-cream)] font-bold text-sm hover:scale-105 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { icon: '🌿', label: '100% натуральный' },
                  { icon: '🔥', label: 'Ручная работа' },
                  { icon: '📦', label: 'Быстрая доставка' },
                ].map((feature) => (
                  <div key={feature.label} className="glass-card rounded-2xl p-4 text-center">
                    <div className="text-2xl mb-2">{feature.icon}</div>
                    <div className="text-[10px] text-[var(--color-dragon-cream)] opacity-40">{feature.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-24"
          >
            <h2 className="text-2xl font-black text-gradient-fire mb-8">Другие продукты</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PRODUCTS.filter((p) => p.id !== product.id).map((p) => (
                <Link key={p.id} href={`/product/${p.id}`} className="group">
                  <div className="glass-card rounded-2xl p-4 hover:border-[rgba(255,184,0,0.2)] transition-all">
                    <div
                      className="w-full aspect-square rounded-xl mb-3 flex items-center justify-center"
                      style={{ background: `radial-gradient(circle, ${p.color}15, transparent)` }}
                    >
                      <div
                        className="w-10 h-16 rounded-lg group-hover:scale-110 transition-transform"
                        style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}88)` }}
                      />
                    </div>
                    <h3 className="text-sm font-bold text-[var(--color-dragon-cream)] group-hover:text-[var(--color-dragon-yellow)] transition-colors truncate">
                      {p.name}
                    </h3>
                    <div className="text-sm font-black text-gradient-fire mt-1">{p.price} ₽</div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PRODUCTS } from '@/lib/constants';

type SortType = 'default' | 'price-asc' | 'price-desc' | 'heat';

function HeatMeter({ level, max }: { level: number; max: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-full ${
            i < level ? 'bg-gradient-fire shadow-[0_0_8px_rgba(255,107,0,0.5)]' : 'bg-[rgba(255,184,0,0.1)]'
          }`}
        />
      ))}
    </div>
  );
}

export default function CatalogPage() {
  const [sort, setSort] = useState<SortType>('default');

  const sorted = [...PRODUCTS].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'heat') return b.heat - a.heat;
    return 0;
  });

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-screen" style={{ background: 'linear-gradient(180deg, var(--color-dragon-black) 0%, var(--color-dragon-dark) 100%)' }}>
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-[0.3em]">
              Каталог
            </span>
            <h1 className="mt-4 text-4xl md:text-7xl font-black text-gradient-fire">
              Вся продукция
            </h1>
            <p className="mt-4 text-sm text-[var(--color-dragon-cream)] opacity-40 max-w-md mx-auto">
              Выберите свой вкус Dragon Blood — от нежной золотой до обжигающей Inferno
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-2 mb-12 flex-wrap"
          >
            {[
              { value: 'default' as SortType, label: 'Все' },
              { value: 'price-asc' as SortType, label: 'Дешевле' },
              { value: 'price-desc' as SortType, label: 'Дороже' },
              { value: 'heat' as SortType, label: 'Острее' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setSort(option.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  sort === option.value
                    ? 'bg-gradient-fire text-[var(--color-dragon-black)]'
                    : 'glass text-[var(--color-dragon-cream)] opacity-60 hover:opacity-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sorted.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                layout
              >
                <Link href={`/product/${product.id}`} className="block group">
                  <div className="glass-card rounded-3xl overflow-hidden hover:border-[rgba(255,184,0,0.2)] transition-all duration-500 group-hover:translate-y-[-4px]">
                    <div
                      className="relative h-64 flex items-center justify-center"
                      style={{ background: `radial-gradient(circle, ${product.color}22, transparent 70%)` }}
                    >
                      {product.badge && (
                        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] text-[10px] font-bold uppercase">
                          {product.badge}
                        </span>
                      )}
                      <div
                        className="w-24 h-40 rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2"
                        style={{
                          background: `linear-gradient(135deg, ${product.color}, ${product.color}88)`,
                          boxShadow: `0 12px 40px ${product.color}44`,
                        }}
                      >
                        <div className="absolute inset-3 rounded-xl border border-white/10 flex items-center justify-center">
                          <span className="text-xs font-black text-white/80 text-center leading-tight">
                            DRAGON<br />BLOOD
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-8">
                      <div className="flex items-start justify-between">
                        <div>
                          <h2 className="text-xl font-bold text-[var(--color-dragon-cream)] group-hover:text-[var(--color-dragon-yellow)] transition-colors">
                            {product.name}
                          </h2>
                          <p className="text-xs text-[var(--color-dragon-cream)] opacity-40 mt-1">{product.subtitle}</p>
                        </div>
                        <div className="text-2xl font-black text-gradient-fire">{product.price} ₽</div>
                      </div>

                      <p className="mt-4 text-sm text-[var(--color-dragon-cream)] opacity-40 leading-relaxed">
                        {product.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-[var(--color-dragon-cream)] opacity-30">Острота</span>
                          <HeatMeter level={product.heat} max={product.maxHeat} />
                        </div>
                        <span className="text-xs text-[var(--color-dragon-cream)] opacity-30">{product.weight}</span>
                      </div>

                      <div className="mt-6 flex gap-3">
                        <button className="flex-1 py-3 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform">
                          В корзину
                        </button>
                        <button className="py-3 px-4 rounded-full glass text-[var(--color-dragon-cream)] text-xs font-bold hover:scale-105 transition-transform">
                          Подробнее
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

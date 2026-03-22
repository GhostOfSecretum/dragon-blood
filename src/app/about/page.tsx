'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { STATS } from '@/lib/constants';

const TIMELINE = [
  { year: '2020', title: 'Идея', text: 'Всё началось с семейного рецепта аджики, который передавался из поколения в поколение. Мы решили поделиться этим вкусом с миром.' },
  { year: '2021', title: 'Первая партия', text: 'Первые 500 банок Dragon Classic были распроданы за неделю. Мы поняли — мир готов к Dragon Blood.' },
  { year: '2022', title: 'Расширение линейки', text: 'Запуск Dragon Inferno и Dragon Gold. Появление в крупных магазинах Москвы и Санкт-Петербурга.' },
  { year: '2023', title: 'Онлайн-прорыв', text: 'Запуск интернет-магазина. Dragon Smoke становится хитом сезона барбекю. 5000+ довольных клиентов.' },
  { year: '2024', title: 'Dragon Herb', text: 'Новый вкус — зелёная аджика с травами. Партнёрство с ведущими шеф-поварами России.' },
  { year: '2026', title: 'Сегодня', text: 'Dragon Blood — это 5 уникальных вкусов, тысячи поклонников и планы по выходу на международный рынок.' },
];

const VALUES = [
  { title: 'Натуральность', text: 'Никаких консервантов, красителей и усилителей вкуса. Только свежие ингредиенты высшего качества.', icon: '🌿' },
  { title: 'Ручная работа', text: 'Каждая банка Dragon Blood — результат ручного труда. Мы контролируем каждый этап производства.', icon: '🤲' },
  { title: 'Традиции', text: 'В основе каждого рецепта — вековые кавказские традиции, адаптированные под современный вкус.', icon: '🏔️' },
  { title: 'Инновации', text: 'Мы не боимся экспериментировать. Carolina Reaper, копчение на дубовой щепе, шафран — мы ищем новые грани вкуса.', icon: '🔬' },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-screen" style={{ background: 'linear-gradient(180deg, var(--color-dragon-black) 0%, var(--color-dragon-dark) 100%)' }}>
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <span className="text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-[0.3em]">О нас</span>
            <h1 className="mt-4 text-4xl md:text-7xl font-black text-gradient-fire">
              Рождённые в огне
            </h1>
            <p className="mt-6 text-base text-[var(--color-dragon-cream)] opacity-40 max-w-2xl mx-auto leading-relaxed">
              Dragon Blood — это больше, чем аджика. Это философия вкуса, рождённая в горах Кавказа 
              и закалённая огнём современных кулинарных технологий. Мы верим, что еда должна быть 
              не просто питательной — она должна вызывать эмоции.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-black text-gradient-fire">
                  {stat.value}<span className="text-lg">{stat.suffix}</span>
                </div>
                <div className="mt-2 text-xs text-[var(--color-dragon-cream)] opacity-40">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="mb-24">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-3xl md:text-5xl font-black text-gradient-fire text-center mb-16"
            >
              Наши ценности
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass-card rounded-3xl p-8 hover:border-[rgba(255,184,0,0.2)] transition-all group"
                >
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-lg font-bold text-[var(--color-dragon-cream)] group-hover:text-[var(--color-dragon-yellow)] transition-colors">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-dragon-cream)] opacity-40 leading-relaxed">
                    {value.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-3xl md:text-5xl font-black text-gradient-fire text-center mb-16"
            >
              Наша история
            </motion.h2>
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-dragon-orange)] via-[var(--color-dragon-red)] to-transparent opacity-20 hidden md:block" />
              <div className="space-y-12">
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    className={`md:flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="glass-card rounded-2xl p-6 inline-block">
                        <div className="text-2xl font-black text-gradient-fire">{item.year}</div>
                        <h3 className="text-lg font-bold text-[var(--color-dragon-cream)] mt-1">{item.title}</h3>
                        <p className="text-sm text-[var(--color-dragon-cream)] opacity-40 mt-2 leading-relaxed max-w-md">
                          {item.text}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex w-4 h-4 rounded-full bg-gradient-fire shadow-[0_0_20px_rgba(255,107,0,0.5)] flex-shrink-0" />
                    <div className="flex-1" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

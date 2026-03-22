'use client';

import Link from 'next/link';
import { NAV_LINKS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(255,184,0,0.1)] bg-[var(--color-dragon-black)]">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-fire flex items-center justify-center">
                <span className="text-xl font-black text-[var(--color-dragon-black)]">D</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-[var(--color-dragon-cream)]">
                DRAGON<span className="text-[var(--color-dragon-red)]"> BLOOD</span>
              </span>
            </div>
            <p className="text-sm text-[var(--color-dragon-cream)] opacity-50 max-w-md leading-relaxed">
              Премиальная аджика, рождённая в огне кавказских традиций. 
              Натуральные ингредиенты, ручная работа, неповторимый вкус.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[var(--color-dragon-orange)] mb-4 uppercase tracking-wider">Навигация</h4>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[var(--color-dragon-cream)] opacity-50 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[var(--color-dragon-orange)] mb-4 uppercase tracking-wider">Контакты</h4>
            <div className="flex flex-col gap-3 text-sm text-[var(--color-dragon-cream)] opacity-50">
              <span>info@dragonblood.ru</span>
              <span>+7 (999) 123-45-67</span>
              <span>Москва, Россия</span>
            </div>
            <div className="flex gap-4 mt-6">
              {['TG', 'VK', 'IG'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-xs font-bold text-[var(--color-dragon-cream)] hover:bg-[var(--color-dragon-orange)] hover:text-[var(--color-dragon-black)] transition-all"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[rgba(255,184,0,0.05)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-dragon-cream)] opacity-30">
            &copy; 2026 Dragon Blood. Все права защищены.
          </p>
          <p className="text-xs text-[var(--color-dragon-cream)] opacity-30">
            Сделано с огнём и любовью
          </p>
        </div>
      </div>
    </footer>
  );
}

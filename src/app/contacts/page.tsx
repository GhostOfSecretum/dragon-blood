'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function ContactsPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-screen" style={{ background: 'linear-gradient(180deg, var(--color-dragon-black) 0%, var(--color-dragon-dark) 100%)' }}>
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-[0.3em]">Контакты</span>
            <h1 className="mt-4 text-4xl md:text-7xl font-black text-gradient-fire">Свяжитесь с нами</h1>
            <p className="mt-4 text-sm text-[var(--color-dragon-cream)] opacity-40 max-w-md mx-auto">
              Есть вопросы, предложения или хотите стать партнёром? Мы всегда на связи.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {submitted ? (
                <div className="glass-card rounded-3xl p-12 text-center">
                  <div className="text-6xl mb-6">🔥</div>
                  <h2 className="text-2xl font-black text-gradient-fire">Спасибо!</h2>
                  <p className="mt-4 text-sm text-[var(--color-dragon-cream)] opacity-50">
                    Ваше сообщение отправлено. Мы ответим в течение 24 часов.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                    className="mt-6 px-6 py-3 rounded-full glass text-[var(--color-dragon-cream)] text-sm font-bold"
                  >
                    Отправить ещё
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 md:p-12">
                  <h2 className="text-2xl font-bold text-[var(--color-dragon-cream)] mb-8">Напишите нам</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-wider mb-2">Имя</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl bg-[rgba(255,184,0,0.05)] border border-[rgba(255,184,0,0.1)] text-[var(--color-dragon-cream)] text-sm focus:outline-none focus:border-[var(--color-dragon-orange)] transition-colors placeholder:text-[var(--color-dragon-cream)] placeholder:opacity-20"
                        placeholder="Ваше имя"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-wider mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl bg-[rgba(255,184,0,0.05)] border border-[rgba(255,184,0,0.1)] text-[var(--color-dragon-cream)] text-sm focus:outline-none focus:border-[var(--color-dragon-orange)] transition-colors placeholder:text-[var(--color-dragon-cream)] placeholder:opacity-20"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--color-dragon-orange)] uppercase tracking-wider mb-2">Сообщение</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl bg-[rgba(255,184,0,0.05)] border border-[rgba(255,184,0,0.1)] text-[var(--color-dragon-cream)] text-sm focus:outline-none focus:border-[var(--color-dragon-orange)] transition-colors resize-none placeholder:text-[var(--color-dragon-cream)] placeholder:opacity-20"
                        placeholder="Ваше сообщение..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-gradient-fire text-[var(--color-dragon-black)] font-bold text-sm uppercase tracking-wider hover:scale-[1.02] transition-transform glow-orange"
                    >
                      Отправить сообщение
                    </button>
                  </div>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {[
                { icon: '📍', title: 'Адрес', text: 'Москва, Россия', sub: 'Производство: Краснодарский край' },
                { icon: '📧', title: 'Email', text: 'info@dragonblood.ru', sub: 'Ответим в течение 24 часов' },
                { icon: '📱', title: 'Телефон', text: '+7 (999) 123-45-67', sub: 'Пн-Пт, 10:00 — 19:00' },
                { icon: '💬', title: 'Соцсети', text: 'Telegram, VK, Instagram', sub: '@dragonblood' },
              ].map((contact, i) => (
                <motion.div
                  key={contact.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass-card rounded-2xl p-6 flex items-start gap-5 hover:border-[rgba(255,184,0,0.2)] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-fire flex items-center justify-center text-xl flex-shrink-0">
                    {contact.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--color-dragon-cream)]">{contact.title}</h3>
                    <p className="text-sm text-[var(--color-dragon-cream)] opacity-70 mt-1">{contact.text}</p>
                    <p className="text-xs text-[var(--color-dragon-cream)] opacity-30 mt-1">{contact.sub}</p>
                  </div>
                </motion.div>
              ))}

              <div className="glass-card rounded-2xl p-8 mt-8">
                <h3 className="text-lg font-bold text-[var(--color-dragon-cream)] mb-4">Для оптовых покупателей</h3>
                <p className="text-sm text-[var(--color-dragon-cream)] opacity-40 leading-relaxed">
                  Мы работаем с ресторанами, магазинами и дистрибьюторами. 
                  Специальные условия для оптовых заказов от 50 единиц. 
                  Напишите нам на <span className="text-[var(--color-dragon-orange)]">wholesale@dragonblood.ru</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

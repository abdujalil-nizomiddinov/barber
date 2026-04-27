'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Star, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function LandingHero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Orqa fon yorug'ligi */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,168,76,0.14) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />
      {/* To'rli naqsh (Grid pattern) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />
      {/* Navigatsiya paneli */}
      <nav className="relative z-10 flex items-center justify-between px-5 py-5 md:px-10 md:py-6 max-w-screen-xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <AppLogo size={36} />
          <span className="font-display text-xl font-700 tracking-tight text-white">
            BarberBook
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-500 text-zinc-400">
          <a href="#services" className="hover:text-gold transition-colors duration-150">
            Xizmatlar
          </a>
          <a href="#barbers" className="hover:text-gold transition-colors duration-150">
            Mutaxassislarimiz
          </a>
          <a href="#reviews" className="hover:text-gold transition-colors duration-150">
            Fikr-mulohazalar
          </a>
        </div>

        <Link href="/booking-flow">
          <button className="btn-gold px-5 py-2.5 text-sm font-600 hidden md:block">
            Navbatga yozilish
          </button>
        </Link>
      </nav>

      {/* Asosiy kontent */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 pt-8 pb-32 md:pt-16 md:pb-24 max-w-screen-xl mx-auto w-full">
        {/* Nishon (Badge) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
          style={{
            background: 'rgba(201,168,76,0.1)',
            border: '1px solid rgba(201,168,76,0.25)',
          }}
        >
          <Star size={13} className="text-gold fill-gold" />
          <span className="text-xs font-600 text-gold tracking-wide uppercase">
            Toshkentdagi №1 sartoshxona
          </span>
        </motion.div>

        {/* Asosiy sarlavha */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-700 leading-[1.05] tracking-tight mb-4"
        >
          <span className="text-white">Mukammal ko‘rinish.</span>
          <br />
          <span className="gold-text">Yuqori ishonch.</span>
        </motion.h1>

        {/* Kichik sarlavha */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-base sm:text-lg text-zinc-400 max-w-md mx-auto mb-10 leading-relaxed"
        >
          Yuqori sifatli soch turmaklari, mahoratli ustalar va navbatlarsiz xizmat. 2 daqiqa ichida navbatga yoziling — har qanday kun va vaqtda.
        </motion.p>

        {/* Harakat tugmalari (CTA) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-3 mb-14"
        >
          <Link href="/booking-flow">
            <button className="btn-gold px-8 py-4 text-base font-600 flex items-center gap-2 w-full sm:w-auto justify-center">
              <Scissors size={18} />
              Navbatga yozilish
            </button>
          </Link>
          <a href="#barbers">
            <button className="btn-ghost px-8 py-4 text-base font-500 w-full sm:w-auto">
              Mutaxassislar bilan tanishish
            </button>
          </a>
        </motion.div>

        {/* Statistikalar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {[
            { value: '4 800+', label: 'Mamnun mijozlar' },
            { value: '4.9', label: 'O‘rtacha reyting', icon: <Star size={12} className="text-gold fill-gold" /> },
            { value: '6 yil', label: 'Tajriba' },
          ]?.map((stat) => (
            <div key={`stat-${stat?.label}`} className="text-center">
              <div className="flex items-center justify-center gap-1 text-2xl font-700 gold-text">
                {stat?.icon}
                {stat?.value}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5 font-500">{stat?.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Manzil va ish vaqti */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-5 mt-10 text-xs text-zinc-500 font-500"
        >
          <div className="flex items-center gap-1.5">
            <MapPin size={13} className="text-gold" />
            Toshkent, Yunusobod tumani
          </div>
          <div className="w-px h-3 bg-zinc-800 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-gold" />
            Har kuni 10:00 — 20:00
          </div>
          <div className="w-px h-3 bg-zinc-800 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Bugun uchun 3 ta bo‘sh joy mavjud
          </div>
        </motion.div>
      </div>
      {/* Pastki qismning gradient o'tishi */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0A0A0A, transparent)' }}
        aria-hidden="true"
      />
    </section>
  );
}
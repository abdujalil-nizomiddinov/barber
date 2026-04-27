'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Crown, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const SERVICES = [
  {
    id: 'service-haircut',
    icon: Scissors,
    name: 'Klassik soch turmagi',
    price: '50 000',
    duration: '30 daqiqa',
    description: 'Yuz tuzilishingizga mos ravishda professional soch kesish. O‘z ichiga yuvish va turmaklash xizmatlarini oladi.',
    popular: false,
    color: '#3B82F6',
  },
  {
    id: 'service-beard',
    icon: Sparkles,
    name: 'Soqolga shakl berish',
    price: '30 000',
    duration: '20 daqiqa',
    description: 'Professional soqol shakllantirish va issiq sochiq yordamida parvarishlash xizmati.',
    popular: false,
    color: '#10B981',
  },
  {
    id: 'service-full',
    icon: Crown,
    name: 'To‘liq xizmatlar to‘plami',
    price: '70 000',
    duration: '50 daqiqa',
    description: 'Mukammal tashqi ko‘rinish uchun — soch va soqol turmagi, issiq sochiq muolajasi hamda bosh massaji.',
    popular: true,
    color: '#C9A84C',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-5 md:px-10 max-w-screen-xl mx-auto">
      {/* Bo'lim sarlavhasi */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-600 text-gold uppercase tracking-wide"
          style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
        >
          Xizmatlarimiz
        </div>
        <h2 className="text-3xl sm:text-4xl font-700 text-white mb-3">
          Biz taqdim etadigan xizmatlar
        </h2>
        <p className="text-zinc-400 text-base max-w-sm mx-auto">
          Har bir xizmat tajribali ustalarimiz tomonidan yuqori sifatli uskunalar yordamida amalga oshiriladi.
        </p>
      </motion.div>

      {/* Xizmatlar kartochkalari */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {SERVICES?.map((service, i) => (
          <motion.div
            key={service?.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Link href="/booking-flow">
              <div
                className="relative p-6 rounded-2xl cursor-pointer group transition-all duration-200 hover:-translate-y-1"
                style={{
                  background: service?.popular
                    ? 'linear-gradient(145deg, rgba(201,168,76,0.1), rgba(201,168,76,0.04))'
                    : '#141414',
                  border: service?.popular
                    ? '1.5px solid rgba(201,168,76,0.4)'
                    : '1.5px solid #1F1F1F',
                  boxShadow: service?.popular ? '0 0 30px rgba(201,168,76,0.08)' : 'none',
                }}
              >
                {/* Ommabop belgisi */}
                {service?.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-700 text-dark-bg"
                    style={{ background: 'linear-gradient(135deg, #A07830, #E8C96A)' }}
                  >
                    Eng ommabop
                  </div>
                )}

                {/* Belgi (Icon) */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${service?.color}18`, border: `1px solid ${service?.color}30` }}
                >
                  <service.icon size={22} style={{ color: service?.color }} />
                </div>

                {/* Xizmat nomi */}
                <div className="mb-1">
                  <h3 className="text-lg font-600 text-white">{service?.name}</h3>
                </div>

                {/* Tavsif */}
                <p className="text-sm text-zinc-400 leading-relaxed mt-3 mb-5">
                  {service?.description}
                </p>

                {/* Pastki qism */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-700 gold-text">{service?.price}</span>
                    <span className="text-xs text-zinc-500 ml-1">so‘m</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-zinc-500 font-500">{service?.duration}</span>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 group-hover:translate-x-1"
                      style={{ background: 'rgba(201,168,76,0.15)' }}
                    >
                      <ArrowRight size={14} className="text-gold" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
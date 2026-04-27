'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const BARBERS = [
  {
    id: 'barber-001',
    name: 'Rustam Nazarov',
    title: 'Bosh mutaxassis',
    experience: '8 yil',
    rating: 4.9,
    reviews: 312,
    specialties: ['Feyd', 'Klassik uslub', 'Soqol shakllantirish'],
    available: true,
    avatar: 'RN',
    avatarBg: 'linear-gradient(135deg, #667eea, #764ba2)',
    instagram: '@rustam.cuts',
  },
  {
    id: 'barber-002',
    name: 'Jasur Mirzayev',
    title: 'Katta stilist',
    experience: '5 yil',
    rating: 4.8,
    reviews: 198,
    specialties: ['Teksturali turmak', 'Skin feyd', 'Issiq sochiq muolajasi'],
    available: true,
    avatar: 'JM',
    avatarBg: 'linear-gradient(135deg, #f093fb, #f5576c)',
    instagram: '@jasur.style',
  },
  {
    id: 'barber-003',
    name: 'Bobur Karimov',
    title: 'Ijodkor stilist',
    experience: '4 yil',
    rating: 4.7,
    reviews: 145,
    specialties: ['Zamonaviy turmaklar', 'Soch dizayni', 'Bo‘yash'],
    available: false,
    avatar: 'BK',
    avatarBg: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    instagram: '@bobur.barber',
  },
];

export default function BarbersSection() {
  return (
    <section id="barbers" className="py-20 px-5 md:px-10 max-w-screen-xl mx-auto">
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
          Bizning jamoa
        </div>
        <h2 className="text-3xl sm:text-4xl font-700 text-white mb-3">Mutaxassislarimiz bilan tanishing</h2>
        <p className="text-zinc-400 text-base max-w-sm mx-auto">
          Zamonaviy va klassik soch turmaklari bo‘yicha ko‘p yillik tajribaga ega sertifikatlangan ustalar.
        </p>
      </motion.div>

      {/* Mutaxassislar kartochkalari */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {BARBERS?.map((barber, i) => (
          <motion.div
            key={barber?.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="card-dark p-6 group hover:border-zinc-700 transition-all duration-200 hover:-translate-y-1"
          >
            {/* Yuqori qism */}
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                {/* Profil rasmi (Avatar) */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-700 text-lg flex-shrink-0"
                  style={{ background: barber?.avatarBg }}
                  aria-label={`${barber?.name} profil rasmi`}
                >
                  {barber?.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-600 text-white text-base">{barber?.name}</h3>
                    <CheckCircle2 size={14} className="text-gold flex-shrink-0" />
                  </div>
                  <p className="text-xs text-zinc-500 font-500">{barber?.title}</p>
                </div>
              </div>

              {/* Holat belgisi */}
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-600 flex-shrink-0"
                style={{
                  background: barber?.available
                    ? 'rgba(16,185,129,0.1)'
                    : 'rgba(100,100,100,0.1)',
                  border: barber?.available
                    ? '1px solid rgba(16,185,129,0.25)'
                    : '1px solid rgba(100,100,100,0.2)',
                  color: barber?.available ? '#10B981' : '#666',
                }}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${barber?.available ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`}
                />
                {barber?.available ? 'Bo‘sh' : 'Band'}
              </div>
            </div>

            {/* Reyting */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 })?.map((_, si) => (
                  <Star
                    key={`star-${barber?.id}-${si}`}
                    size={12}
                    className={si < Math.floor(barber?.rating) ? 'text-gold fill-gold' : 'text-zinc-700'}
                  />
                ))}
              </div>
              <span className="text-sm font-600 text-white">{barber?.rating}</span>
              <span className="text-xs text-zinc-500">({barber?.reviews} ta fikr)</span>
            </div>

            {/* Yo'nalishlar */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {barber?.specialties?.map((spec) => (
                <span
                  key={`spec-${barber?.id}-${spec}`}
                  className="text-xs px-2.5 py-1 rounded-full font-500"
                  style={{ background: '#1A1A1A', border: '1px solid #2A2A2A', color: '#A0A0A0' }}
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Pastki qism */}
            <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                {barber?.instagram}
              </div>
              <span className="text-xs text-zinc-500 font-500">{barber?.experience} tajriba</span>
            </div>

            {/* Navbatga yozilish tugmasi */}
            {barber?.available && (
              <Link href="/booking-flow">
                <button className="btn-gold w-full mt-4 py-3 text-sm font-600">
                  {barber?.name?.split(' ')?.[0]} bilan navbatga yozilish
                </button>
              </Link>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
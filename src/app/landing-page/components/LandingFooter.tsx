'use client';
import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { MapPin, Phone, Clock, AtSign } from 'lucide-react';

export default function LandingFooter() {
  return (
    <footer className="border-t border-zinc-900 py-12 px-5 md:px-10 max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
        {/* Brend ma'lumotlari */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AppLogo size={32} />
            <span className="font-display text-lg font-700 text-white">BarberBook</span>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
            Toshkent markazidagi premium darajadagi sartoshxona xizmati. Bir necha soniya ichida
            navbatga yoziling.
          </p>
        </div>

        {/* Aloqa ma'lumotlari */}
        <div>
          <h4 className="text-sm font-600 text-white mb-4">Aloqa</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <MapPin size={14} className="text-gold flex-shrink-0" />
              Toshkent sh., Yunusobod tumani, Amir Temur shohko‘chasi, 15-uy
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <Phone size={14} className="text-gold flex-shrink-0" />
              +998 71 234 56 78
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <Clock size={14} className="text-gold flex-shrink-0" />
              Har kuni 10:00 — 20:00
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <AtSign size={14} className="text-gold flex-shrink-0" />
              @barberbook.uz
            </div>
          </div>
        </div>

        {/* Tezkor havolalar */}
        <div>
          <h4 className="text-sm font-600 text-white mb-4">Tezkor havolalar</h4>
          <div className="space-y-2">
            {[
              { en: 'Services', uz: 'Xizmatlar' },
              { en: 'Our Barbers', uz: 'Mutaxassislarimiz' },
              { en: 'Reviews', uz: 'Fikr-mulohazalar' },
              { en: 'Book Now', uz: 'Navbatga yozilish' },
            ]?.map((item) => (
              <a
                key={`footer-link-${item.en}`}
                href={
                  item.en === 'Book Now'
                    ? '/booking-flow'
                    : `#${item.en?.toLowerCase()?.replace(' ', '-')}`
                }
                className="block text-sm text-zinc-400 hover:text-gold transition-colors duration-150"
              >
                {item.uz}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-zinc-600">© 2026 BarberBook. Barcha huquqlar himoyalangan.</p>
        <p className="text-xs text-zinc-600">Toshkent, O‘zbekiston · UZS</p>
      </div>
    </footer>
  );
}

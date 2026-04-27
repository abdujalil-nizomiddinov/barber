'use client';
import React, { useState } from 'react';
import { Scissors, Sparkles, Crown, Clock, ArrowRight } from 'lucide-react';
import { BookingData } from './BookingFlowClient';

const SERVICES = [
  {
    id: 'svc-haircut',
    icon: Scissors,
    name: 'Klassik soch turmagi',
    price: 50000,
    priceDisplay: '50 000',
    duration: '30 daqiqa',
    description: 'Professional soch kesish, yuvish va fen yordamida shakl berish.',
    color: '#3B82F6',
  },
  {
    id: 'svc-beard',
    icon: Sparkles,
    name: 'Soqolga shakl berish',
    price: 30000,
    priceDisplay: '30 000',
    duration: '20 daqiqa',
    description: 'Soqolni professional shakllantirish va issiq sochiq orqali parvarishlash.',
    color: '#10B981',
  },
  {
    id: 'svc-full',
    icon: Crown,
    name: 'To‘liq xizmatlar to‘plami',
    price: 70000,
    priceDisplay: '70 000',
    duration: '50 daqiqa',
    description: 'Soch va soqol turmagi, issiq sochiq muolajasi hamda bosh massaji.',
    color: '#C9A84C',
    popular: true,
  },
];

type Props = {
  selected: string | undefined;
  onSelect: (data: Partial<BookingData>) => void;
};

export default function Step1Services({ selected, onSelect }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="mb-6">
        <h2 className="text-2xl font-800 text-white mb-1">Xizmatni tanlang</h2>
        <p className="text-sm text-zinc-500">O‘zingizga kerakli xizmat turini belgilang.</p>
      </div>

      <div className="space-y-3">
        {SERVICES.map((service) => {
          const isSelected = selected === service.id;
          const isHovered = hovered === service.id;

          return (
            <button
              key={service.id}
              className="w-full text-left transition-all duration-200 outline-none"
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() =>
                onSelect({
                  serviceId: service.id,
                  serviceName: service.name,
                  servicePrice: service.price,
                  serviceDuration: service.duration,
                })
              }
            >
              <div
                className="relative p-5 rounded-2xl transition-all duration-300"
                style={{
                  background: isSelected
                    ? 'rgba(201,168,76,0.08)'
                    : isHovered
                    ? '#1A1A1A' : '#141414',
                  border: isSelected
                    ? '1.5px solid #C9A84C'
                    : isHovered
                    ? '1.5px solid rgba(201,168,76,0.4)'
                    : '1.5px solid #1F1F1F',
                  boxShadow: isSelected ? '0 0 25px rgba(201,168,76,0.15)' : 'none',
                }}
              >
                {/* Ommabop belgisi */}
                {service.popular && (
                  <div
                    className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-800 text-[#0A0A0A] uppercase tracking-wider"
                    style={{ background: 'linear-gradient(135deg, #A07830, #E8C96A)' }}
                  >
                    Eng ommabop
                  </div>
                )}

                <div className="flex items-center gap-4">
                  {/* Belgi (Icon) */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${service.color}15`,
                      border: `1px solid ${service.color}30`,
                    }}
                  >
                    <service.icon size={20} style={{ color: service.color }} />
                  </div>

                  {/* Kontent */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-700 text-white text-base mb-1">{service.name}</h3>
                    <p className="text-xs text-zinc-500 line-clamp-2 mb-2 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-[11px] font-600 text-zinc-400">
                        <Clock size={12} className="text-gold" />
                        {service.duration}
                      </div>
                      <span className="text-zinc-800">|</span>
                      <span className="text-[11px] font-600 text-gold uppercase tracking-wider">
                        Oldindan to‘lov: 20 000 so‘m
                      </span>
                    </div>
                  </div>

                  {/* Narx */}
                  <div className="flex flex-col items-end gap-3 flex-shrink-0">
                    <div className="text-right">
                      <p className="text-lg font-800 text-white tabular-nums">{service.priceDisplay}</p>
                      <p className="text-[10px] font-700 text-zinc-500 uppercase tracking-widest">so‘m</p>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isSelected ? 'bg-gold text-dark-bg' : 'bg-zinc-900 text-gold border border-zinc-800'
                      }`}
                    >
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-zinc-600 text-center mt-8 leading-relaxed uppercase tracking-widest">
        Joyni band qilish uchun 20 000 so‘m miqdorida <br/>oldindan to‘lov undiriladi.
      </p>
    </div>
  );
}
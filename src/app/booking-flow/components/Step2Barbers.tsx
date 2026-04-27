'use client';
import React, { useState } from 'react';
import { Star, CheckCircle2, ArrowLeft, ArrowRight, Award } from 'lucide-react';
import { BookingData } from './BookingFlowClient';

const BARBERS = [
  {
    id: 'barber-001',
    name: 'Rustam Nazarov',
    title: 'Bosh mutaxassis · 8 yil tajriba',
    rating: 4.9,
    reviews: 312,
    specialties: ['Feyd', 'Klassik', 'Soqol'],
    available: true,
    nextSlot: '13:00',
    avatar: 'RN',
    avatarBg: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  {
    id: 'barber-002',
    name: 'Jasur Mirzayev',
    title: 'Katta stilist · 5 yil tajriba',
    rating: 4.8,
    reviews: 198,
    specialties: ['Tekstura', 'Skin feyd', 'Parvarish'],
    available: true,
    nextSlot: '14:30',
    avatar: 'JM',
    avatarBg: 'linear-gradient(135deg, #f093fb, #f5576c)',
  },
  {
    id: 'barber-003',
    name: 'Bobur Karimov',
    title: 'Ijodkor stilist · 4 yil tajriba',
    rating: 4.7,
    reviews: 145,
    specialties: ['Zamonaviy', 'Dizayn', 'Bo‘yash'],
    available: false,
    nextSlot: 'Ertaga',
    avatar: 'BK',
    avatarBg: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
];

type Props = {
  selected: string | undefined;
  onSelect: (data: Partial<BookingData>) => void;
  onBack: () => void;
};

export default function Step2Barbers({ selected, onSelect, onBack }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 hover:bg-zinc-800"
        >
          <ArrowLeft size={16} className="text-zinc-400" />
        </button>
        <div>
          <h2 className="text-2xl font-800 text-white mb-0.5">Mutaxassisni tanlang</h2>
          <p className="text-sm text-zinc-500">Sizga xizmat ko‘rsatadigan ustani belgilang.</p>
        </div>
      </div>

      <div className="space-y-3">
        {BARBERS.map((barber) => {
          const isSelected = selected === barber.id;
          const isHovered = hovered === barber.id;
          const isDisabled = !barber.available;

          return (
            <button
              key={barber.id}
              className="w-full text-left transition-all duration-200 disabled:cursor-not-allowed outline-none"
              disabled={isDisabled}
              onMouseEnter={() => !isDisabled && setHovered(barber.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                if (!isDisabled) {
                  onSelect({ barberId: barber.id, barberName: barber.name });
                }
              }}
            >
              <div
                className="p-5 rounded-2xl transition-all duration-300"
                style={{
                  background: isSelected
                    ? 'rgba(201,168,76,0.08)'
                    : isDisabled
                    ? '#0F0F0F'
                    : isHovered
                    ? '#1A1A1A' : '#141414',
                  border: isSelected
                    ? '1.5px solid #C9A84C'
                    : isDisabled
                    ? '1.5px solid #161616'
                    : isHovered
                    ? '1.5px solid rgba(201,168,76,0.4)'
                    : '1.5px solid #1F1F1F',
                  opacity: isDisabled ? 0.6 : 1,
                  boxShadow: isSelected ? '0 0 25px rgba(201,168,76,0.15)' : 'none',
                }}
              >
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-800 text-xl"
                      style={{ background: barber.avatarBg }}
                    >
                      {barber.avatar}
                    </div>
                    {isSelected && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gold flex items-center justify-center border-2 border-[#0A0A0A]">
                        <CheckCircle2 size={14} className="text-[#0A0A0A]" />
                      </div>
                    )}
                  </div>

                  {/* Ma'lumotlar */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-700 text-white text-base">{barber.name}</span>
                      {barber.reviews > 200 && <Award size={14} className="text-gold" />}
                    </div>
                    <p className="text-[11px] font-600 text-zinc-500 uppercase tracking-wider mb-2">{barber.title}</p>

                    {/* Reyting */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, si) => (
                          <Star
                            key={`bstar-${barber.id}-${si}`}
                            size={12}
                            className={
                              si < Math.floor(barber.rating)
                                ? 'text-gold fill-gold' : 'text-zinc-800'
                            }
                          />
                        ))}
                      </div>
                      <span className="text-xs font-700 text-white">{barber.rating}</span>
                      <span className="text-[11px] text-zinc-600">({barber.reviews} ta fikr)</span>
                    </div>

                    {/* Yo'nalishlar (Tags) */}
                    <div className="flex flex-wrap gap-1.5">
                      {barber.specialties.map((spec) => (
                        <span
                          key={`spec2-${barber.id}-${spec}`}
                          className="text-[10px] px-2 py-0.5 rounded-md font-700 bg-zinc-900 border border-zinc-800 text-zinc-500 uppercase tracking-tight"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Holat qismi */}
                  <div className="flex flex-col items-end justify-between self-stretch py-1">
                    <div
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-800 uppercase tracking-wider"
                      style={{
                        background: barber.available ? 'rgba(16,185,129,0.1)' : 'rgba(100,100,100,0.1)',
                        color: barber.available ? '#10B981' : '#666',
                        border: barber.available ? '1px solid rgba(16,185,129,0.2)' : '1px solid #222',
                      }}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${barber.available ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
                      {barber.available ? 'Bo‘sh' : 'Band'}
                    </div>

                    {!isDisabled && (
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isSelected ? 'bg-gold text-dark-bg' : 'bg-zinc-900 text-gold border border-zinc-800'
                        }`}
                      >
                        <ArrowRight size={16} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-zinc-600 text-center mt-6 uppercase tracking-widest leading-relaxed">
        Mutaxassis Boburning ish grafigi bugun uchun to‘liq band. <br/>Ertangi kunga yozilishni tavsiya etamiz.
      </p>
    </div>
  );
}
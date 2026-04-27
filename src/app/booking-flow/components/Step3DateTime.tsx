'use client';
import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { BookingData } from './BookingFlowClient';

// Vaqt oraliqlarini generatsiya qilish (10:00–20:00)
const TIME_SLOTS = Array.from({ length: 21 }, (_, i) => {
  const totalMinutes = 10 * 60 + i * 30;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}).filter((t) => {
  const [h] = t.split(':').map(Number);
  return h < 20;
});

// Band qilingan vaqtlar (Backend bo'lmagani uchun hozircha simulyatsiya)
const BOOKED_SLOTS = new Set(['12:00', '13:30', '15:00', '17:30']);

// DINAMIK SANA GENERATSIYASI
function getNext7Days() {
  const days = [];
  const today = new Date(); // Qat'iy sanadan voz kechdik, endi u hozirgi vaqtni oladi
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

const DAYS = getNext7Days();
const DAY_NAMES = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
const MONTH_NAMES = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'
];

type Props = {
  selected: { date?: string; timeSlot?: string };
  onSelect: (data: Partial<BookingData>) => void;
  onBack: () => void;
};

export default function Step3DateTime({ selected, onSelect, onBack }: Props) {
  // Avval tanlangan sana bo'lsa o'shani oladi, bo'lmasa bugungini
  const formatDateKey = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const [selectedDate, setSelectedDate] = useState<string>(
    selected.date ?? formatDateKey(DAYS[0])
  );
  const [selectedSlot, setSelectedSlot] = useState<string | undefined>(selected.timeSlot);

  const canContinue = selectedDate && selectedSlot;

  const handleContinue = () => {
    if (canContinue) {
      onSelect({ date: selectedDate, timeSlot: selectedSlot });
    }
  };

  const selectedDateObj = DAYS.find((d) => formatDateKey(d) === selectedDate) ?? DAYS[0];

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
          <h2 className="text-2xl font-700 text-white mb-0.5">Sana va vaqtni tanlang</h2>
          <p className="text-sm text-zinc-500">O‘zingizga qulay tashrif vaqtini belgilang.</p>
        </div>
      </div>

      {/* Kalendar qismi */}
      <div className="rounded-2xl p-4 mb-4" style={{ background: '#141414', border: '1px solid #1F1F1F' }}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-600 text-white uppercase tracking-wider">
            {MONTH_NAMES[selectedDateObj.getMonth()]} {selectedDateObj.getFullYear()}
          </span>
        </div>

        <div className="flex justify-between gap-1 overflow-x-auto pb-2 scrollbar-hide">
          {DAYS.map((day) => {
            const key = formatDateKey(day);
            const isSelected = selectedDate === key;
            const isToday = formatDateKey(new Date()) === key;

            return (
              <button
                key={`day-${key}`}
                onClick={() => {
                  setSelectedDate(key);
                  setSelectedSlot(undefined); // Sana o'zgarganda vaqtni qayta tanlash shart
                }}
                className="flex flex-col items-center min-w-[50px] gap-1 py-3 rounded-xl transition-all duration-200"
                style={{
                  background: isSelected ? 'linear-gradient(135deg, #A07830, #C9A84C)' : 'transparent',
                  border: isSelected ? 'none' : isToday ? '1px solid rgba(201,168,76,0.5)' : '1px solid #1F1F1F',
                }}
              >
                <span className="text-[10px] font-600 uppercase" style={{ color: isSelected ? '#0A0A0A' : '#666' }}>
                  {DAY_NAMES[day.getDay()]}
                </span>
                <span className="text-sm font-700" style={{ color: isSelected ? '#0A0A0A' : '#D0D0D0' }}>
                  {day.getDate()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vaqtlar qismi */}
      <div className="rounded-2xl p-4 mb-6" style={{ background: '#141414', border: '1px solid #1F1F1F' }}>
        <div className="flex items-center gap-2 mb-4">
          <Clock size={14} className="text-gold" />
          <span className="text-sm font-600 text-white">Mavjud vaqtlar</span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {TIME_SLOTS.map((slot) => {
            const isBooked = BOOKED_SLOTS.has(slot) && selectedDate === formatDateKey(DAYS[0]);
            const isSelected = selectedSlot === slot;

            return (
              <button
                key={`slot-${slot}`}
                disabled={isBooked}
                onClick={() => setSelectedSlot(slot)}
                className={`py-3 text-xs font-700 rounded-xl border transition-all duration-150 ${
                  isSelected 
                    ? 'bg-gold/10 border-gold text-gold' 
                    : isBooked 
                    ? 'bg-zinc-900/50 border-zinc-800 text-zinc-700 cursor-not-allowed' 
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleContinue}
        disabled={!canContinue}
        className="w-full py-4 rounded-2xl text-base font-700 transition-all duration-300 disabled:opacity-30"
        style={{
          background: canContinue ? 'linear-gradient(135deg, #A07830, #C9A84C)' : '#1A1A1A',
          color: canContinue ? '#0A0A0A' : '#444',
          boxShadow: canContinue ? '0 10px 30px rgba(201,168,76,0.2)' : 'none',
        }}
      >
        {canContinue ? 'Keyingi bosqichga o‘tish' : 'Vaqtni tanlang'}
      </button>
    </div>
  );
}
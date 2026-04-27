'use client';
import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Scissors,
  Phone,
  Copy,
  Share2,
  ArrowRight,
  MapPin,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import AppLogo from '@/components/ui/AppLogo';

// Sana va oylarni formatlash (Kitobiy o'zbek tilida)
const DAY_NAMES = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
const MONTH_NAMES = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

function formatDate(dateStr?: string | null) {
  if (!dateStr) return 'Mavjud emas';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${d}-${MONTH_NAMES[m - 1]}, ${y}-yil (${DAY_NAMES[date.getDay()]})`;
}

// Booking ID yaratish (Mijoz ismi va vaqtiga asoslangan)
function generateBookingId(name: string, date: string, time: string) {
  const chars = (name + date + time).replace(/[^a-zA-Z0-9]/g, '');
  const part1 = name.slice(0, 3).toUpperCase() || 'BB';
  const part2 = Math.abs(chars.charCodeAt(0) * 137 + chars.charCodeAt(1) * 31) % 9000 + 1000;
  return `BB-${part1}-${part2}`;
}

export default function BookingConfirmationClient() {
  const params = useSearchParams();
  const [copied, setCopied] = useState(false);

  // URL dan ma'lumotlarni olish
  const service = params.get('service') ?? 'Xizmat tanlanmagan';
  const barber = params.get('barber') ?? 'Mutaxassis tanlanmagan';
  const date = params.get('date') ?? '';
  const time = params.get('time') ?? '';
  const name = params.get('name') ?? 'Mehmon';
  const phone = params.get('phone') ?? '';
  const price = params.get('price') ?? '0';

  const bookingId = generateBookingId(name, date, time);
  const deposit = 20000;
  const remaining = (parseInt(price) - deposit).toLocaleString();

  const handleCopy = () => {
    navigator.clipboard.writeText(bookingId).then(() => {
      setCopied(true);
      toast.success('Buyurtma raqami nusxalandi!');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = async () => {
    const text = `BarberBook orqali mening navbatim:\n\n✨ Xizmat: ${service}\n👤 Mutaxassis: ${barber}\n📅 Sana: ${formatDate(date)}\n⏰ Vaqt: ${time}\n🆔 Buyurtma raqami: ${bookingId}`;
    
    if (navigator.share) {
      await navigator.share({ title: 'BarberBook Tashrif Tafsilotlari', text });
    } else {
      navigator.clipboard.writeText(text);
      toast.success('Ma’lumotlar nusxalandi!');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 border-b border-[#1A1A1A]">
        <div className="flex items-center gap-2">
          <AppLogo size={28} />
          <span className="font-display text-base font-700 text-white">BarberBook</span>
        </div>
        <div className="px-3 py-1 rounded-full text-[10px] font-700 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Tasdiqlandi
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-8 max-w-lg mx-auto w-full pb-32">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center mb-10"
        >
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/20 flex items-center justify-center mb-5">
            <CheckCircle2 size={40} className="text-emerald-500" />
          </div>
          <h1 className="text-3xl font-800 text-white mb-2 text-center">Barchasi tayyor!</h1>
          <p className="text-sm text-zinc-500 text-center max-w-[280px]">
            Sizning navbatingiz muvaffaqiyatli band qilindi. Tashrifingizni kutib qolamiz!
          </p>
        </motion.div>

        {/* Booking ID Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-4 mb-6 flex items-center justify-between border border-gold/20 bg-gold/[0.03]"
        >
          <div>
            <p className="text-[10px] text-zinc-500 font-700 uppercase tracking-wider mb-1">Buyurtma raqami</p>
            <p className="text-xl font-800 text-gold font-mono">{bookingId}</p>
          </div>
          <button
            onClick={handleCopy}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all bg-gold/10 border border-gold/20 active:scale-95"
          >
            <Copy size={16} className={copied ? 'text-emerald-400' : 'text-gold'} />
          </button>
        </motion.div>

        {/* Details Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl p-6 mb-6 bg-[#141414] border border-[#1F1F1F] space-y-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <Scissors size={18} className="text-gold" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-zinc-500 uppercase font-700 tracking-wide">Xizmat turi</p>
              <p className="text-sm font-700 text-white">{service}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <User size={18} className="text-gold" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-zinc-500 uppercase font-700 tracking-wide">Mutaxassis</p>
              <p className="text-sm font-700 text-white">{barber}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-gold" />
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-700">Sana</p>
                <p className="text-xs font-700 text-white">{formatDate(date).split(' (')[0]}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 border-l border-zinc-800 pl-4">
              <Clock size={16} className="text-gold" />
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-700">Vaqt</p>
                <p className="text-xs font-700 text-white">{time}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800">
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-zinc-500" />
              <p className="text-xs text-zinc-400">Amir Temur shohko‘chasi, 15, Toshkent</p>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleShare}
            className="w-full py-4 rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] text-zinc-300 font-700 text-sm flex items-center justify-center gap-2 hover:bg-[#222] transition-all"
          >
            <Share2 size={18} />
            Tafsilotlarni ulashish
          </button>

          <Link href="/" className="block">
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#A07830] to-[#C9A84C] text-[#0A0A0A] font-800 text-sm flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(201,168,76,0.2)]">
              Bosh sahifaga qaytish
              <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
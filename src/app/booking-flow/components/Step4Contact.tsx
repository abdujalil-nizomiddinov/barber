'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { ArrowLeft, User, Phone, CheckCircle, Loader2, Scissors, Calendar, Clock, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { BookingData } from './BookingFlowClient';

type ContactFields = {
  name: string;
  phone: string;
};

type Props = {
  booking: Partial<BookingData>;
  onBack: () => void;
  onUpdate: (data: Partial<BookingData>) => void;
};

// Sana va oylarni o'zbekcha formatlash
const DAY_NAMES = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
const MONTH_NAMES = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

function formatDate(dateStr?: string) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${d}-${MONTH_NAMES[m - 1]}, ${y}-yil (${DAY_NAMES[date.getDay()]})`;
}

export default function Step4Contact({ booking, onBack, onUpdate }: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFields>({
    defaultValues: {
      name: booking.name ?? '',
      phone: booking.phone ?? '+998',
    },
  });

  const onSubmit = async (data: ContactFields) => {
    setIsSubmitting(true);
    onUpdate({ name: data.name, phone: data.phone });

    // Ma'lumotlarni yig'ish va simulyatsiya qilish (Hozircha bot/to'lovsiz)
    await new Promise((r) => setTimeout(r, 1500));

    toast.success('Navbat muvaffaqiyatli band qilindi!');

    // Confirmation sahifasiga ma'lumotlarni uzatish
    const params = new URLSearchParams({
      service: booking.serviceName ?? '',
      barber: booking.barberName ?? '',
      date: booking.date ?? '',
      time: booking.timeSlot ?? '',
      name: data.name,
      phone: data.phone,
      price: String(booking.servicePrice ?? 0),
    });

    router.push(`/booking-confirmation?${params.toString()}`);
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 hover:bg-zinc-800 disabled:opacity-30"
        >
          <ArrowLeft size={16} className="text-zinc-400" />
        </button>
        <div>
          <h2 className="text-2xl font-700 text-white mb-0.5">Tasdiqlash</h2>
          <p className="text-sm text-zinc-500">Ma’lumotlaringizni tekshiring va tasdiqlang.</p>
        </div>
      </div>

      {/* Tanlangan xizmatlar xulosasi */}
      <div className="rounded-2xl p-5 mb-6" style={{ background: '#141414', border: '1px solid #1F1F1F' }}>
        <h3 className="text-[10px] font-700 text-zinc-500 uppercase tracking-[2px] mb-4">Buyurtma xulosasi</h3>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
              <Scissors size={18} className="text-gold" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] text-zinc-500 uppercase font-600">Xizmat</p>
              <p className="text-sm font-700 text-white">{booking.serviceName}</p>
            </div>
            <p className="text-sm font-700 gold-text">{booking.servicePrice?.toLocaleString()} so‘m</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
              <Calendar size={18} className="text-gold" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] text-zinc-500 uppercase font-600">Sana va vaqt</p>
              <p className="text-sm font-700 text-white">
                {formatDate(booking.date)} <span className="text-gold">at {booking.timeSlot}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Aloqa ma'lumotlari formasi */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-600 text-zinc-500 uppercase tracking-wider mb-2 ml-1">To‘liq ismingiz</label>
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                {...register('name', { required: 'Ismingizni kiritishingiz shart' })}
                type="text"
                placeholder="Masalan: Alisher Usmonov"
                className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl py-4 pl-12 pr-4 text-white focus:border-gold outline-none transition-all"
              />
            </div>
            {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-600 text-zinc-500 uppercase tracking-wider mb-2 ml-1">Telefon raqamingiz</label>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                {...register('phone', { 
                  required: 'Telefon raqami shart',
                  pattern: { value: /^\+998[0-9]{9}$/, message: 'Raqam noto‘g‘ri (+998XXXXXXXXX)' } 
                })}
                type="tel"
                placeholder="+998 90 123 45 67"
                className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl py-4 pl-12 pr-4 text-white focus:border-gold outline-none transition-all font-mono"
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl text-base font-800 flex items-center justify-center gap-3 transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #A07830, #C9A84C)',
              color: '#0A0A0A',
              boxShadow: '0 10px 30px rgba(201,168,76,0.3)',
            }}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Tasdiqlanmoqda...</span>
              </>
            ) : (
              <>
                <CheckCircle size={20} />
                <span>Navbatni band qilish</span>
              </>
            )}
          </button>
          
          <div className="flex items-center justify-center gap-2 mt-4 text-zinc-600">
            <ShieldCheck size={14} />
            <span className="text-[10px] font-600 uppercase tracking-wider">Ma’lumotlaringiz xavfsiz saqlanadi</span>
          </div>
        </div>
      </form>
    </div>
  );
}
'use client';
import React from 'react';
import { X } from 'lucide-react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function BookingHeader() {
  return (
    <header
      className="flex items-center justify-between px-5 py-4 border-b"
      style={{ borderColor: '#1A1A1A' }}
    >
      <div className="flex items-center gap-2">
        <AppLogo size={28} />
        <span className="font-display text-base font-700 text-white">BarberBook</span>
      </div>

      <Link href="/landing-page">
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 hover:bg-zinc-800"
          aria-label="Navbatdan chiqish" // Kitobiy tilda: "Close booking" -> "Navbatdan chiqish"
        >
          <X size={18} className="text-zinc-400" />
        </button>
      </Link>
    </header>
  );
}
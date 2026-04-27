'use client';
import React, { useState, useEffect } from 'react';
import { Scissors } from 'lucide-react';
import Link from 'next/link';

export default function StickyBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 400px skroll qilingandan so'ng ko'rinadi
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{
        background: 'linear-gradient(to top, #0A0A0A 60%, transparent)',
        paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))',
      }}
    >
      <Link href="/booking-flow">
        <button className="btn-gold w-full py-4 text-base font-600 flex items-center justify-center gap-2 shadow-lg">
          <Scissors size={18} />
          Navbatga yozilish — 30 000 so‘mdan boshlab
        </button>
      </Link>
    </div>
  );
}
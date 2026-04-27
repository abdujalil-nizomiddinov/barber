'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

export default function MapSection() {
  // Google Maps koordinatalari (Amir Temur 15, Tashkent uchun)
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.53633842323!2d69.2783!3d41.3145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b2933333333%3A0x3333333333333333!2sAmir%20Temur%20Avenue%2015!5e0!3m2!1suz!2suz!4v1714230000000!5m2!1suz!2suz";

  const openInGoogleMaps = () => {
    window.open("https://www.google.com/maps/dir/?api=1&destination=41.3145,69.2783", "_blank");
  };

  return (
    <section id="location" className="py-20 px-5 md:px-10 max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Chap taraf: Matn va ma'lumotlar */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-[10px] font-800 text-gold uppercase tracking-widest bg-gold/10 border border-gold/20">
            <MapPin size={12} />
            Bizning manzil
          </div>
          <h2 className="text-3xl sm:text-4xl font-800 text-white mb-6">
            Bizni topish juda oson
          </h2>
          
          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-gold" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase font-700 tracking-wider mb-1">Manzilimiz</p>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  Toshkent sh., Yunusobod tumani,<br />
                  Amir Temur shohko‘chasi, 15-uy
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                <Clock size={18} className="text-gold" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase font-700 tracking-wider mb-1">Ish vaqti</p>
                <p className="text-sm text-zinc-200">Har kuni: 10:00 — 20:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-gold" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase font-700 tracking-wider mb-1">Aloqa uchun</p>
                <p className="text-sm text-zinc-200">+998 71 234 56 78</p>
              </div>
            </div>
          </div>

          <button
            onClick={openInGoogleMaps}
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-white font-700 text-sm hover:bg-gold hover:text-black transition-all duration-300"
          >
            <Navigation size={18} className="group-hover:animate-bounce" />
            Marshrutni aniqlash
          </button>
        </motion.div>

        {/* O'ng taraf: Interaktiv xarita */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl"
        >
          {/* Xaritani qoraytirish uchun overlay (ixtiyoriy) */}
          <div className="absolute inset-0 bg-gold/5 pointer-events-none z-10" />
          
          <iframe
            src={mapSrc}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="BarberBook Location"
          ></iframe>
        </motion.div>

      </div>
    </section>
  );
}
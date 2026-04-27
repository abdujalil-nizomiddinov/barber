'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ExternalLink, Heart } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    id: 1,
    url: 'https://picsum.photos/seed/barber1/600/800',
    title: 'Skin Fade',
    barber: 'Rustam',
    likes: 42,
  },
  {
    id: 2,
    url: 'https://picsum.photos/seed/barber2/600/700',
    title: 'Klassik turmak',
    barber: 'Jasur',
    likes: 38,
  },
  {
    id: 3,
    url: 'https://picsum.photos/seed/barber3/600/900',
    title: 'Soqol dizayni',
    barber: 'Rustam',
    likes: 56,
  },
  {
    id: 4,
    url: 'https://picsum.photos/seed/barber4/600/850',
    title: 'Textured Crop',
    barber: 'Jasur',
    likes: 29,
  },
  {
    id: 5,
    url: 'https://picsum.photos/seed/barber5/600/750',
    title: 'Sharp Lineup',
    barber: 'Bobur',
    likes: 61,
  },
  {
    id: 6,
    url: 'https://picsum.photos/seed/barber6/600/800',
    title: 'Taper Fade',
    barber: 'Jasur',
    likes: 47,
  },
];

export default function WorkGallery() {
  return (
    <section id="gallery" className="py-20 px-5 md:px-10 max-w-screen-xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-[10px] font-800 text-gold uppercase tracking-widest bg-gold/10 border border-gold/20">
          <Camera size={12} />
          Galareya
        </div>
        <h2 className="text-3xl sm:text-4xl font-800 text-white mb-3">Ishlarimizdan namunalar</h2>
        <p className="text-zinc-500 text-sm max-w-sm mx-auto">
          Bizning ustalarimiz tomonidan yaratilgan eng so‘nggi va mukammal soch turmaklari.
        </p>
      </motion.div>

      <div className="columns-2 md:columns-3 gap-4 space-y-4">
        {GALLERY_IMAGES.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
          >
            <img
              src={item.url}
              alt={item.title}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-700 text-sm">{item.title}</p>
                  <p className="text-gold text-[10px] font-600 uppercase tracking-tighter">
                    Usta: {item.barber}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <ExternalLink size={14} className="text-white" />
                </div>
              </div>
            </div>

            {/* Like count endi xato bermaydi, chunki sonlar aniq (static) */}
            <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm flex items-center gap-1 text-[10px] font-700 text-white">
              <Heart size={10} className="fill-red-500 text-red-500" />
              {item.likes}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

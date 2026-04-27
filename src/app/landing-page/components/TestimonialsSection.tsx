'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 'review-001',
    name: 'Amir Toshmatov',
    date: '2 kun avval',
    rating: 5,
    text: 'Rustam feyd turmagini mahorat bilan bajardi. Toshkentda men ko‘rgan eng yaxshi xizmatlardan biri. Navbatga yozilish jarayoni ham juda oson — bir daqiqadan kam vaqt ketdi.',
    service: 'Klassik soch turmagi',
    avatar: 'AT',
    avatarBg: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  {
    id: 'review-002',
    name: 'Dilshod Yusupov',
    date: '5 kun avval',
    rating: 5,
    text: 'Jasur mutaxassisdan to‘liq xizmatlar to‘plamini oldim. Ayniqsa, issiq sochiq orqali bajarilgan muolaja juda yoqdi. Endi har ikki haftada tashrif buyurishni rejalashtirdim.',
    service: 'To‘liq xizmatlar to‘plami',
    avatar: 'DY',
    avatarBg: 'linear-gradient(135deg, #f093fb, #f5576c)',
  },
  {
    id: 'review-003',
    name: 'Kamol Ergashev',
    date: '1 hafta avval',
    rating: 5,
    text: 'Onlayn navbatga yozildim va belgilangan vaqtda kelsam, kutishlarsiz qabul qilishdi. Aynan menga kerakli xizmat. Jasur — o‘z ishining ustasi, soqolga aniq va chiroyli shakl berdi.',
    service: 'Soqolga shakl berish',
    avatar: 'KE',
    avatarBg: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  {
    id: 'review-004',
    name: 'Sanjar Rahimov',
    date: '2 hafta avval',
    rating: 5,
    text: 'Ilova orqali navbatga yozilish juda qulay ekan. Rustam — haqiqiy professional, soch turmagi aynan men tasvirlagandek ko‘rinishga ega bo‘ldi.',
    service: 'Klassik soch turmagi',
    avatar: 'SR',
    avatarBg: 'linear-gradient(135deg, #43e97b, #38f9d7)',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="py-20 px-5 md:px-10 max-w-screen-xl mx-auto">
      {/* Sarlavha qismi */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-600 text-gold uppercase tracking-wide"
          style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
        >
          Mijozlar fikri
        </div>
        <h2 className="text-3xl sm:text-4xl font-700 text-white mb-3">
          Mijozlarimiz biz haqimizda
        </h2>
        <div className="flex items-center justify-center gap-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 })?.map((_, i) => (
              <Star key={`hero-star-${i}`} size={16} className="text-gold fill-gold" />
            ))}
          </div>
          <span className="text-white font-600">4.9</span>
          <span className="text-zinc-500 text-sm">312 ta fikr asosida</span>
        </div>
      </motion.div>

      {/* Fikrlar katakchasi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {TESTIMONIALS?.map((review, i) => (
          <motion.div
            key={review?.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="card-dark p-5 relative"
          >
            {/* Qo'shtirnoq belgisi */}
            <div className="absolute top-4 right-4 opacity-10">
              <Quote size={32} className="text-gold" />
            </div>

            {/* Fikr bildiruvchi */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-700 text-sm flex-shrink-0"
                style={{ background: review?.avatarBg }}
                aria-label={`${review?.name} profil rasmi`}
              >
                {review?.avatar}
              </div>
              <div>
                <div className="font-600 text-white text-sm">{review?.name}</div>
                <div className="text-xs text-zinc-500">{review?.date}</div>
              </div>
            </div>

            {/* Yulduzchalar */}
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: review?.rating })?.map((_, si) => (
                <Star key={`rev-star-${review?.id}-${si}`} size={12} className="text-gold fill-gold" />
              ))}
            </div>

            {/* Fikr matni */}
            <p className="text-sm text-zinc-400 leading-relaxed mb-3">{review?.text}</p>

            {/* Xizmat turi belgisi */}
            <span
              className="text-xs px-2.5 py-1 rounded-full font-500"
              style={{
                background: 'rgba(201,168,76,0.08)',
                border: '1px solid rgba(201,168,76,0.2)',
                color: '#C9A84C',
              }}
            >
              {review?.service}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
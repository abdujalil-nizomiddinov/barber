'use client';
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BookingHeader from './BookingHeader';
import StepIndicator from './StepIndicator';
import Step1Services from './Step1Services';
import Step2Barbers from './Step2Barbers';
import Step3DateTime from './Step3DateTime';
import Step4Contact from './Step4Contact';

export type BookingData = {
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: string;
  barberId: string;
  barberName: string;
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
};

// Bosqichlar nomlari kitobiy tilda
const STEPS = ['Xizmat turi', 'Mutaxassis', 'Sana va vaqt', 'Tasdiqlash'];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
  }),
};

export default function BookingFlowClient() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [booking, setBooking] = useState<Partial<BookingData>>({});

  const goNext = () => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, 4));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  // Ma'lumotlarni yangilash funksiyasi (Xatosiz merge qilish)
  const updateBooking = (data: Partial<BookingData>) => {
    setBooking((prev) => ({
      ...prev,
      ...data
    }));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col font-sans antialiased selection:bg-gold/30">
      <BookingHeader />

      {/* Jarayon ko'rsatkichi */}
      <div className="px-5 pt-6 pb-2 max-w-lg mx-auto w-full">
        <StepIndicator currentStep={step} steps={STEPS} />
      </div>

      {/* Bosqichlar tarkibi */}
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={`step-${step}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 overflow-y-auto"
          >
            <div className="px-5 py-6 max-w-lg mx-auto w-full pb-32">
              {step === 1 && (
                <Step1Services
                  selected={booking.serviceId}
                  onSelect={(data) => {
                    updateBooking(data);
                    goNext();
                  }}
                />
              )}
              {step === 2 && (
                <Step2Barbers
                  selected={booking.barberId}
                  onSelect={(data) => {
                    updateBooking(data);
                    goNext();
                  }}
                  onBack={goBack}
                />
              )}
              {step === 3 && (
                <Step3DateTime
                  selected={{ date: booking.date, timeSlot: booking.timeSlot }}
                  onSelect={(data) => {
                    updateBooking(data);
                    goNext();
                  }}
                  onBack={goBack}
                />
              )}
              {step === 4 && (
                <Step4Contact
                  booking={booking}
                  onBack={goBack}
                  onUpdate={updateBooking}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dizayn uchun pastki gradient (faqat mobilda chiroyli ko'rinish uchun) */}
      <div className="fixed bottom-0 left-0 right-0 h-24 pointer-events-none bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
    </div>
  );
}
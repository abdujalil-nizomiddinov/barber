import { Suspense } from 'react';
import BookingConfirmationClient from './components/BookingConfirmationClient';

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark-bg" />}>
      <BookingConfirmationClient />
    </Suspense>
  );
}
import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';
import { Toaster } from 'sonner';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'BarberBook — Toshkentda premium sartoshxonaga onlayn navbatga yozilish',
  description: 'Toshkentning eng mahoratli mutaxassislaridan soch va soqol turmagi xizmatlarini oling. Xizmat turini, mutaxassisni va vaqtni tanlab, 2 daqiqadan kamroq vaqt ichida navbatga yoziling.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className="bg-dark-bg text-white font-sans antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#1A1A1A',
              border: '1px solid #2A2A2A',
              color: '#F2F2F2',
              fontFamily: 'DM Sans, sans-serif',
              borderRadius: '12px',
            },
          }}
        />
      </body>
    </html>
  );
}
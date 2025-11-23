// app/auth/layout.jsx
import '@/app/globals.css'; // pastikan tailwind tersedia
import React from 'react';

export const metadata = {
  title: 'Auth - Party',
};

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        {children}
      </div>
    </div>
  );
}

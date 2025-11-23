'use client';
import React from 'react';

export default function AuthButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="w-full bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition"
    >
      {children}
    </button>
  );
}

'use client';
import Image from 'next/image';

export default function AuthCard({ title, subtitle, children, image }) {

  return (
    <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
      <div className="text-center mb-6">
        <div className="mx-auto w-32 h-32 rounded-lg overflow-hidden">
          {/* environment akan transform path lokal jadi URL; gunakan logoUrl */}
          <Image src={image} alt="Party Logo" className='w-full object-contain' />
        </div>

        <h1 className="mt-4 text-2xl font-semibold text-gray-900">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>

      <div>{children}</div>
    </div>
  );
}

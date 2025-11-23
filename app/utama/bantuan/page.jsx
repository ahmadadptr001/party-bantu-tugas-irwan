'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Search, MessageCircle, Map, ShieldCheck } from 'lucide-react';

export default function HelpPage() {
  const [search, setSearch] = useState('');

  const faqs = [
    {
      q: 'Bagaimana cara memesan destinasi?',
      a: 'Pilih destinasi lalu tekan tombol pesan dan ikuti langkah berikutnya.',
    },
    {
      q: 'Bagaimana cara membatalkan pesanan?',
      a: 'Anda dapat membatalkan melalui halaman riwayat pesanan.',
    },
    {
      q: 'Metode pembayaran apa yang tersedia?',
      a: 'Kami mendukung transfer bank, e-wallet, dan kartu kredit.',
    },
    {
      q: 'Bagaimana cara memperbarui informasi profil?',
      a: 'Masuk ke halaman akun dan tekan tombol edit profil.',
    },
  ];

  const filtered = faqs.filter((i) =>
    i.q.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white px-5 py-24">
      <div className="max-w-3xl mx-auto space-y-14">
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900">
            Pusat Bantuan
          </h1>
          <p className="text-gray-500 text-base">
            Solusi cepat untuk kebutuhan Anda
          </p>
        </div>

        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <Input
            placeholder="Cari pertanyaan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 py-6 rounded-2xl border-gray-200 text-lg"
          />
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {filtered.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border border-gray-200 rounded-2xl px-5"
            >
              <AccordionTrigger className="text-left text-xl font-semibold text-gray-900 py-5 hover:text-orange-500">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-lg text-gray-600 pb-5 leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 text-base py-10">
              Tidak ditemukan hasil.
            </p>
          )}
        </Accordion>

        <div className="pt-4 space-y-10">
          <h2 className="text-4xl font-bold text-center">Butuh yang lain?</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center space-y-3 hover:border-orange-500 transition">
              <MessageCircle size={36} className="text-orange-500" />
              <h3 className="text-xl font-semibold">Live Chat</h3>
              <p className="text-sm text-gray-500">
                Dapatkan jawaban cepat dari tim kami.
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center space-y-3 hover:border-orange-500 transition">
              <Map size={36} className="text-orange-500" />
              <h3 className="text-xl font-semibold">Panduan Penggunaan</h3>
              <p className="text-sm text-gray-500">
                Pelajari cara menggunakan fitur aplikasi.
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center space-y-3 hover:border-orange-500 transition">
              <ShieldCheck size={36} className="text-orange-500" />
              <h3 className="text-xl font-semibold">Keamanan Akun</h3>
              <p className="text-sm text-gray-500">
                Tips menjaga akun Anda tetap aman.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

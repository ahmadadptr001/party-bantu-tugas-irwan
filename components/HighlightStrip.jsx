'use client';

import Image from 'next/image';

const items = [
  {
    title: 'Festival & Event Besar',
    desc: 'Acara musik, budaya, dan seni terbaik dari seluruh Indonesia.',
    img: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335',
  },
  {
    title: 'Eksplorasi Alam',
    desc: 'Temukan tempat eksotis dengan panorama yang tak terlupakan.',
    img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
  },
  {
    title: 'Destinasi Populer',
    desc: 'Kota dengan pesona unik yang wajib kamu kunjungi tahun ini.',
    img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
  },
];

export default function HighlightStripModern() {
  return (
    <section className="w-full py-24">
      <div className="container mx-auto px-4 space-y-16">
        {/* Title Section */}
        <div className="max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
            Inspirasi Perjalanan
            <span className="text-orange-500"> Terbaru</span>
          </h2>
          <p className="text-gray-600 mt-4 text-lg">
            Koleksi pilihan terbaik untuk pengalaman wisata yang lebih berkesan.
          </p>
        </div>

        {/* Broken Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {items.map((item, i) => (
            <div
              key={i}
              className={`space-y-3 ${i === 1 ? 'md:translate-y-10' : ''}`}
            >
              <div className="relative h-[330px] rounded-3xl overflow-hidden bg-gray-100">
                <Image
                  fill
                  src={item.img}
                  alt={item.title}
                  className="object-cover duration-700 transition-all hover:scale-110"
                />
              </div>

              <div>
                <p className="uppercase tracking-wide text-orange-500 text-sm font-semibold">
                  {i === 0 ? 'Festival' : i === 1 ? 'Eksplorasi' : 'Destinasi'}
                </p>

                <h3 className="text-2xl font-semibold tracking-tight mt-1">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-[15px] leading-relaxed mt-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

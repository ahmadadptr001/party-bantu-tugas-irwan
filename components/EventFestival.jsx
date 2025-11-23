'use client';

import Image from 'next/image';
import Link from 'next/link';

const events = [
  {
    title: 'Summer Music Festival',
    location: 'Bali',
    date: '12–14 Agustus 2025',
    image:
      'https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Electric Night Party',
    location: 'Jakarta',
    date: '21 Juli 2025',
    image:
      'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Indie Art & Culture Fest',
    location: 'Bandung',
    date: '3–5 September 2025',
    image:
      'https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function EventFestival() {
  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Event & Festival Populer
          </h2>
          <p className="text-gray-600 mt-2">
            Temukan event seru yang sedang trending di kota-kota besar
            Indonesia.
          </p>
        </div>

        {/* Card List */}
        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {/* Image */}
              <div className="relative w-full h-56">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-2">
                <h3 className="text-xl font-semibold">{event.title}</h3>
                <p className="text-sm text-gray-500">{event.location}</p>
                <p className="text-sm text-gray-700">{event.date}</p>

                <Link
                  href="#"
                  className="mt-3 inline-block bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-400 text-sm"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

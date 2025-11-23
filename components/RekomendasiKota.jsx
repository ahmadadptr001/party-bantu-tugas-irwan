import kuta from '@/app/assets/kuta.webp';
import ubud from '@/app/assets/ubud.webp';
import jakarta from '@/app/assets/jakarta.webp';
import yogyakarta from '@/app/assets/yogyakarta.webp';
import bali from '@/app/assets/bali.webp';
import bintan from '@/app/assets/bintan.webp';
import denpasar from '@/app/assets/denpasar.webp';
import labuanBajo from '@/app/assets/labuan-bajo.webp';
import batam from '@/app/assets/batam.webp';
import surabaya from '@/app/assets/surabaya.webp';
import canggu from '@/app/assets/canggu.webp';
import bandung from '@/app/assets/bandung.webp';
import banyuwangi from '@/app/assets/banyuwangi.webp';
import medan from '@/app/assets/medan.webp';
import kabupatenMalang from '@/app/assets/kabupaten-malang.webp';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';
import Image from 'next/image';

export default function RekomendasiKota() {
  const item_kota = [
    {
      name: 'Kuta',
      image: kuta,
    },
    {
      name: 'Ubud',
      image: ubud,
    },
    {
      name: 'Jakarta',
      image: jakarta,
    },
    {
      name: 'Yogyakarta',
      image: yogyakarta,
    },
    {
      name: 'Bali',
      image: bali,
    },
    {
      name: 'Bintan',
      image: bintan,
    },
    {
      name: 'Denpasar',
      image: denpasar,
    },
    {
      name: 'Labuan Bajo',
      image: labuanBajo,
    },
    {
      name: 'Batam',
      image: batam,
    },
    {
      name: 'Surabaya',
      image: surabaya,
    },
    {
      name: 'Canggu',
      image: canggu,
    },
    {
      name: 'Bandung',
      image: bandung,
    },
    {
      name: 'Banyuwangi',
      image: banyuwangi,
    },
    {
      name: 'Medan',
      image: medan,
    },
    {
      name: 'Kabupaten Malang',
      image: kabupatenMalang,
    },
  ];
  return (
    <main className="px-6 py-12 w-full">
      <p className="text-3xl font-semibold mb-3">Kota yang wajib dikunjungi</p>

      <Carousel className="w-full relative overflow-hidden">
        <CarouselContent>
          {item_kota.map((item, i) => (
            <CarouselItem
              key={i}
              className="md:basis-1/4 sm:basis-1/3 basis-1/2 xl:basis-1/6 lg:basis-1/5"
            >
              <div className="relative rounded-md">
                <Image
                  src={item.image}
                  alt={item.name}
                  className="rounded-lg object-cover w-full h-full"
                />
                <div className="bg-gradient-to-r from-orange-900/40 to-orange-900/10 flex items-end p-4 absolute inset-0">
                  <p className="text-white font-semibold text-2xl">{item.name}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className='left-2 bg-white text-orange-800 border-orange-800' />
        <CarouselNext className='right-2 bg-white text-orange-800 border-orange-800'/>
      </Carousel>
    </main>
  );
}

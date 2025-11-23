import bg1 from '@/app/assets/bg.jpg';
import bg2 from '@/app/assets/bg2.jpeg';
import bg3 from '@/app/assets/bg3.jpg';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

export default function Hero() {
  const item_caorusel = [
    {
      name: 'background bali',
      src: bg1,
    },
    {
      name: 'background danau',
      src: bg2,
    },
    {
      name: 'background pelabuhan',
      src: bg3,
    },
  ];

  return (
    <main className="h-[60vh] relative">
      <Carousel
        opts={{ align: 'start', loop: true }}
        plugins={[
          Autoplay({
            delay: 2500,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full mx-auto"
      >
        <CarouselContent>
          {item_caorusel.map((item, i) => (
            <CarouselItem key={i}>
              <Image
                src={item.src}
                alt={item.name}
                className="w-full h-[60vh] object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="bg-gradient-to-r from-black/50 bg-orange-500/20 absolute inset-0 items-center flex justify-center">
        <div className="text-white text-center">
          <p className="text-4xl font-bold">
            Jelajahi, Rasakan, dan Rayakan Keindahannya
          </p>
          <p className="text-xl mt-3">
            Temukan Surga di Setiap Sudut Indonesia
          </p>
        </div>
      </div>
    </main>
  );
}

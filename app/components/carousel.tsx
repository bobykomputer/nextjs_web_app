'use client'

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

interface CarouselItem {
  id: number;
  title: string;
  body: string;
  imageUrl: string;
  docs?: string;
}

export default function Carousel({ items }: { items: CarouselItem[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000 }) // ← Auto défilement 4s
  ]);

  return (
    <div className="overflow-hidden relative" ref={emblaRef}>
      <div className="flex">
        {items.map((item) => (
          <div key={item.id} className="flex-[0_0_100%] relative">
            <Image
              src={item.imageUrl}
              alt={item.title}
              width={2000}
              height={1000}
              className="w-full h-auto object-cover"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client'

import { useState, useEffect, useRef, useCallback } from "react";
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

export default function CarouselNetflix({ items }: { items: CarouselItem[] }) {

    const autoplay = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));
    const [emblaRef, emblaApi] = useEmblaCarousel(
        { loop: true },
        [autoplay.current]
    );

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
    const scrollNext = () => emblaApi && emblaApi.scrollNext();
    const scrollTo = (index: number) => emblaApi && emblaApi.scrollTo(index);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        setScrollSnaps(emblaApi.scrollSnapList());
        onSelect();
        emblaApi.on("select", onSelect);
    }, [emblaApi, onSelect]);


  return (
    <div
      className="relative overflow-hidden group border-3 border-white"
      onMouseEnter={() => autoplay.current.stop()}
      onMouseLeave={() => autoplay.current.reset()}
    >
      {/* Slides */}
      <div className="overflow-hidden" ref={emblaRef}>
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
                <h3 className="text-sm md:text-xl font-semibold">{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flèches */}
      <button
        onClick={scrollPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full md:opacity-0 md:group-hover:opacity-100 transition"
      >
        ‹
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full md:opacity-0 md:group-hover:opacity-100 transition"
      >
        ›
      </button>

      {/* Pastilles de pagination */}
      <div className="absolute bottom-2 md:bottom-4 left-1/2 -translate-x-1/2 flex md:space-x-2 space-x-4">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`md:w-3 md:h-3 w-2 h-2 rounded-full transition ${
              index === selectedIndex ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

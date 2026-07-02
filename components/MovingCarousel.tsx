"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

const SLIDES = [
  { id: 1, src: "/images/slide12.jpg", alt: "Slide 1" },
  { id: 2, src: "/images/slide20.jpg", alt: "Slide 2" },
  { id: 3, src: "/images/slide33.jpg", alt: "Slide 3" },
];

export default function MovingCarousel() {
  // Initialize the carousel with loop option and autoplay plugin
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 2200, stopOnInteraction: false })
  ]);

  return (
    <div className="w-full max-w-4xl mx-auto overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {SLIDES.map((slide) => (
          <div key={slide.id} className="flex-[0_0_100%] min-w-0 relative h-64 md:h-96">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover rounded-xl"
              priority={slide.id === 1} // Optimize loading for the first image
            />
          </div>
        ))}
      </div>
    </div>
  );
}
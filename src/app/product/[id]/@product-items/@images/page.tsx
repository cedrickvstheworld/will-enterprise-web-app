"use client";
import { useEffect, useRef } from "react";
import Splide from "@splidejs/splide";

export default function Images({ images }: { images: string[] }) {
  const splideRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!splideRef.current) return;
    const splide = new Splide(splideRef.current, {
      rewind: true,
      arrows: false,
    });

    splide.mount();
    return () => {
      splide.destroy()
    };
  }, []);

  return (
    <div
      className={`w-full text-center`}
    >
      <div ref={splideRef} className="splide">
        <div className="splide__track">
          <ul className="splide__list">
            {images.map((url, i) => (
              <li key={i} className="splide__slide">
                <div className="h-60 md:h-80 2xl:h-100 overflow-hidden flex items-center justify-center">
                  <img
                    src={url}
                    alt={`Slide ${i + 1}`}
                    className="object-cover w-full h-full rounded-md"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

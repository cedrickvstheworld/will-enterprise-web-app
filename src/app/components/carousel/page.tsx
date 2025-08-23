"use client";
import { useEffect, useRef } from "react";
import Splide from "@splidejs/splide";
import styles from "./carousel.module.css";

export default function Carousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const splideRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!splideRef.current) return;
    const splide = new Splide(splideRef.current, {
      perPage: 2,
      drag: 'free',
      padding: '5rem',
      rewind: true,
      gap: "2rem",
      // autoplay: true,
      // interval: 3000, // interval between scrolls (ms)
      // pauseOnHover: true,
      // pauseOnFocus: false,
      arrows: false,
      breakpoints: {
        1250: {
          perPage: 3, // tablet
          gap: "1rem",
        },
        1000: {
          perPage: 2,
          padding: '0',
        },
        700: {
          perPage: 1, // mobile
          gap: "0.5rem",
        },
      },
    });
    splide.mount();
    return () => {
      splide.destroy()
    };
  }, []);

  return (
    <div
      className={`w-full my-15 py-5 lg:py-8 text-center ${styles.recentProjectsContainer}`}
    >
      <h1 className={`text-4xl mb-10 ${styles.heading}`}>{title}</h1>
      <div ref={splideRef} className="splide">
        <div className="splide__track">
          <ul className="splide__list">
            {images.map((url, i) => (
              <li key={i} className="splide__slide">
                <div className="h-90 xl:h-145 overflow-hidden flex items-center justify-center">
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

      <style jsx global>{`
        .splide__pagination {
          margin-top: 50px;
          position: relative;
        }

        .splide__pagination__page {
          background: #888;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin: 0 4px;
        }

        .splide__pagination__page.is-active {
          background: #111;
        }
      `}</style>
    </div>
  );
}

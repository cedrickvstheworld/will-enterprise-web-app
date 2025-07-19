'use client'
import { useEffect } from 'react';
import Splide from '@splidejs/splide';
import styles from "./recent-projects.module.css";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";

const images = [
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
]

export default function RecentProjects() {
  useEffect(() => {
  const splide = new Splide( '.splide', {
    perPage: 3,
    rewind : true,
    gap: "2rem",
    autoplay: true,
    interval: 2000, // interval between scrolls (ms)
    pauseOnHover: true,
    pauseOnFocus: false,
    breakpoints: {
      1300: {
        perPage: 2,     // tablet
        gap: '1rem',
        arrows: false,
      },
      1000: {
        arrows: false,
      },
      700: {
        perPage: 1,     // mobile
        gap: '0.5rem',
      },
    },
  } );

  splide.mount();
  }, []);

  return (
    <div className={`w-full my-15 py-20 px-0 lg:px-20 text-center ${styles.recentProjectsContainer}`}>
      <h1 className={`text-4xl mb-5 ${styles.heading}`}>Recent Projects</h1>
      <div className="splide px-3 lg:px-25">
        <div className="splide__track">
          <ul className="splide__list">
            {images.map((url, i) => (
              <li key={i} className="splide__slide">
                <div className="h-90 overflow-hidden flex items-center justify-center">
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

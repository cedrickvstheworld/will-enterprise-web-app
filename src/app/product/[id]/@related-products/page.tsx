"use client";
import { useEffect, useRef } from "react";
import Splide from "@splidejs/splide";
import styles from "./related-products.module.css";

const images = [
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
  "/images/banner-bg.png",
];

export default function RelatedProducts() {
  const splideRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!splideRef.current) return;
    const splide = new Splide(splideRef.current, {
      perPage: 4,
      rewind: true,
      gap: "2rem",
      breakpoints: {
        1300: {
          perPage: 3, // tablet
          gap: "1rem",
          arrows: false,
        },
        1000: {
          arrows: false,
        },
        700: {
          perPage: 2, // mobile
          gap: "0.5rem",
        },
        500: {
          perPage: 1,
        },
      },
    });

    splide.mount();
    return () => {
      splide.destroy();
    };
  }, []);

  return (
    <div
      className={`w-full my-0 lg:my-10 py-10 px-0 lg:px-20 text-center ${styles.relatedProductsContainer}`}
    >
      <h1 className={`text-4xl mb-10 ${styles.heading}`}>Related Products</h1>
      <div
        ref={splideRef}
        id="relatedProductSplide"
        className="splide px-3 lg:px-25"
      >
        <div className="splide__track">
          <ul className="splide__list">
            {images.map((url, i) => (
              <li key={i} className="splide__slide">
                <div className="h-60 overflow-hidden flex items-center justify-center">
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
      <style jsx global>
        {`
          #relatedProductSplide > .splide__pagination {
            margin-top: 30px;
            position: relative;
          }
          .${styles.relatedProductSplide} .splide__pagination__page.is-active {
            background: #111;
          }
        `}
      </style>

      <style jsx>{`
        .${styles.relatedProductSplide} .splide__pagination__page {
          background: #888;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin: 0 4px;
        }
      `}</style>
    </div>
  );
}

"use client";
import { useEffect, useRef } from "react";
import Splide from "@splidejs/splide";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import styles from "./certifications-and-ratings.module.css";

const contents = [
  "Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, ",
  "Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, ",
  "Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, ",
  "Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, ",
  "Lorem ipsum dolor sit amet, consectetur adipisci elit, Lorem ipsum dolor sit amet, consectetur adipisci elit Lorem ipsum dolor sit amet, consectetur adipisci elit Lorem ipsum dolor sit amet, consectetur adipisci elit Lorem ipsum dolor sit amet, consectetur adipisci elitsed eiusmod tempor incidunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, ",
];

export default function CertificationsAndRatings() {
  const splideRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!splideRef.current) return;
    const splide = new Splide(splideRef.current, {
      perPage: 3,
      rewind: true,
      gap: "2rem",
      breakpoints: {
        1300: {
          perPage: 2, // tablet
          gap: "1rem",
          arrows: false,
        },
        1000: {
          arrows: false,
        },
        700: {
          perPage: 1, // mobile
          gap: "0.5rem",
        },
      },
    });

    splide.mount();
    return () => {
      splide.destroy();
    };
  }, []);
  return (
    <div className={`${styles.container}`}>
      <h1 className={`text-2xl ${styles.heading}`}>
        Certifications and Customer Rating/Testimonials
      </h1>

      <div
        ref={splideRef}
        className={`splide ${styles.localSplide} px-3 lg:px-25`}
      >
        <div className="splide__track">
          <ul className="splide__list">
            {contents.map((c, i) => (
              <li key={i} className="splide__slide">
                <div className="h-80 overflow-hidden flex items-center justify-center">
                  <div className={styles.card}>
                    <p className={styles.cardContent}>"{c}"</p>
                    <ul className="flex">
                      <a>
                        <FontAwesomeIcon
                          icon={faStar}
                          style={{ color: "var(--dark)" }}
                        />
                      </a>
                      <a>
                        <FontAwesomeIcon
                          icon={faStar}
                          style={{ color: "var(--dark)" }}
                        />
                      </a>
                      <a>
                        <FontAwesomeIcon
                          icon={faStar}
                          style={{ color: "var(--dark)" }}
                        />
                      </a>
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style jsx global>
        {`
          .${styles.localSplide} .splide__pagination__page.is-active {
            background: #111;
          }
        `}
      </style>

      <style jsx>{`
        .${styles.localSplide} .splide__pagination {
          margin-top: 0;
          position: relative;
        }

        .${styles.localSplide} .splide__pagination__page {
          background: #888;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin: 0 4px;
        }

        @media screen and (max-width: 680px) {
          .${styles.localSplide} .splide__list {
            max-width: 450px;
          }
        }

        @media screen and (max-width: 580px) {
          .${styles.localSplide} .splide__list {
            max-width: 400px;
          }
        }

        @media screen and (max-width: 450px) {
          .${styles.localSplide} .splide__list {
            max-width: 300px;
          }
        }

        @media screen and (max-width: 350px) {
          .${styles.localSplide} .splide__list {
            max-width: 270px;
          }
        }
      `}</style>
    </div>
  );
}

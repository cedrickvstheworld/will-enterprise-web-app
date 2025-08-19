import styles from "./banner.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLightbulb,
  faGear,
  faArrowUpRightDots,
  faCheckToSlot,
} from "@fortawesome/free-solid-svg-icons";

export default function Banner() {
  return (
    <div>
      <div className={styles.container}>
        <div className={styles.bannerHeroContainer}>
          <div className={`space-x-50 ${styles.bannerFooter}`}>
            <a className={styles.bannerFooterItem}>
              <div className="flex items-center">
                <div className={`${styles.bannerFooterLogo}`}>
                  <FontAwesomeIcon
                    icon={faLightbulb}
                    style={{ color: "var(--light)" }}
                  />
                </div>
                <span className="relative left-2">40+ Years</span>
              </div>
              <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
                of Industry Knowledge
              </div>
            </a>
            <a className={styles.bannerFooterItem}>
              <div className="flex items-center">
                <div className={`${styles.bannerFooterLogo}`}>
                  <FontAwesomeIcon
                    icon={faGear}
                    style={{ color: "var(--light)" }}
                  />
                </div>
                <span className="relative left-2">60,000 m2</span>
              </div>
              <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
                Modern Infrastructure
              </div>
            </a>
            <a className={styles.bannerFooterItem}>
              <div className="flex items-center">
                <div className={`${styles.bannerFooterLogo}`}>
                  <FontAwesomeIcon
                    icon={faArrowUpRightDots}
                    style={{ color: "var(--light)" }}
                  />
                </div>
                <span className="relative left-2">200+  Professionals</span>
              </div>
              <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
                High-Performance Team
              </div>
            </a>
            <a className={styles.bannerFooterItem}>
              <div className="flex items-center">
                <div className={`${styles.bannerFooterLogo}`}>
                  <FontAwesomeIcon
                    icon={faCheckToSlot}
                    style={{ color: "var(--light)" }}
                  />
                </div>
                <span className="relative left-2">1000+ Orders</span>
              </div>
              <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
                Delivered Worldwide
              </div>
            </a>
          </div>
        </div>
        <div className={`space-y-4 ${styles.bannerDescriptionContainer}`}>
          <h1 className={` text-4xl ${styles.heading}`}>Vlad Model X</h1>
          <p className={styles.p}>
            Manufacturing Solutions that that transform challenges into<br></br>
            efficiency and sustainability
          </p>
          {/* this button might come back */}
          <div className={`${styles.bannerBtns} flex gap-x-3`}>
            <button className="btnInfo">Get a Qoute</button>
            <button className="btnPrimary">Learn More</button>
          </div>
        </div>
        {/* <div className={styles.bannerTagWrapper}>
        <BannerTag />
      </div> */}
      </div>

      <div className={`space-y-5 space-x-10 ${styles.bannerFooterMobile}`}>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faLightbulb}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">
                40+ Years{" "}
                <span
                  style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}
                >
                  of Industry Knowledge
                </span>
              </span>
            </div>
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faGear}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">
                60,000 m2{" "}
                <span
                  style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}
                >
                  Modern Infrastructure
                </span>
              </span>
            </div>
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faArrowUpRightDots}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">
                200+  Professionals{" "}
                <span
                  style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}
                >
                  High-Performance Team
                </span>
              </span>
            </div>
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faCheckToSlot}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">
                1000+ Orders{" "}
                <span
                  style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}
                >
                  Delivered Worldwide
                </span>
              </span>
            </div>
          </div>
        </a>
      </div>
      <div>
        <div className={`space-y-4 ${styles.bannerDescriptionContainerMobile}`}>
          <h1 className={` text-4xl ${styles.heading}`}>Vlad Model X</h1>
          <p className={styles.p}>
            Manufacturing Solutions that that transform challenges into<br></br>
            efficiency and sustainability
          </p>
          {/* this button might come back */}
          <div className={`${styles.bannerBtns} flex gap-x-3 justify-center`}>
            <button className="btnInfo">Get a Qoute</button>
            <button className="btnPrimary">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}

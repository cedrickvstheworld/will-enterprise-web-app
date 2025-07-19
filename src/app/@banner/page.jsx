import styles from "./banner.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolder,
  faBriefcase,
  faThumbsUp,
} from "@fortawesome/free-solid-svg-icons";

export default function Banner() {
  return (
    <div>
      <div className={styles.container}>
        <div className={styles.bannerHeroContainer}></div>
        <div className={`space-y-4 ${styles.bannerDescriptionContainer}`}>
          <h1 className={` text-4xl ${styles.heading}`}>
            Nulla et quibusdam quia vel suscipit
          </h1>
          <p className={styles.p}>
            Aut cumque quia aut temporibus natus id asperiores nulla <br></br>
            et quibusdam quia vel suscipit reiciendis ab velit vero ea
          </p>
          {/* this button might come back */}
          {/* <div className={styles.bannerBtns}>
            <button className="btnPrimary">Book a Call</button>
          </div> */}
        </div>
        {/* <div className={styles.bannerTagWrapper}>
        <BannerTag />
      </div> */}
      </div>

      <div className={`space-x-50 ${styles.bannerFooter}`}>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogo}`}>
              <FontAwesomeIcon
                icon={faFolder}
                style={{ color: "var(--light)" }}
              />
            </div>
            <span className="relative left-2">430+</span>
          </div>
          <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
            Projects Completed
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogo}`}>
              <FontAwesomeIcon
                icon={faBriefcase}
                style={{ color: "var(--light)" }}
              />
            </div>
            <span className="relative left-2">20+</span>
          </div>
          <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
            Years of Experience
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogo}`}>
              <FontAwesomeIcon
                icon={faThumbsUp}
                style={{ color: "var(--light)" }}
              />
            </div>
            <span className="relative left-2">390+</span>
          </div>
          <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
            Happy Customers
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogo}`}>
              <FontAwesomeIcon
                icon={faThumbsUp}
                style={{ color: "var(--light)" }}
              />
            </div>
            <span className="relative left-2">69+</span>
          </div>
          <div style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>
            Angry Customers
          </div>
        </a>
      </div>

      <div className={`space-y-5 space-x-10 ${styles.bannerFooterMobile}`}>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faFolder}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">430+ <span style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>Projects Completed</span></span>
            </div>
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faBriefcase}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">20+ <span style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>Years of Experience</span></span>
            </div>
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faThumbsUp}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">390+ <span style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>Happy Customers</span></span>
            </div>
          </div>
        </a>
        <a className={styles.bannerFooterItem}>
          <div className="flex items-center">
            <div className={`${styles.bannerFooterLogoMobile}`}>
              <FontAwesomeIcon
                icon={faThumbsUp}
                style={{ color: "var(--light)" }}
              />
              <span className="relative left-2">390+ <span style={{ fontFamily: "Gotham", fontSize: "var(--text-sm)" }}>Angry Customers</span></span>
            </div>
          </div>
        </a>
      </div>
      <div>
        <div className={`space-y-4 ${styles.bannerDescriptionContainerMobile}`}>
          <h1 className={` text-4xl ${styles.heading}`}>
            Nulla et quibusdam quia vel suscipit
          </h1>
          <p className={styles.p}>
            Aut cumque quia aut temporibus natus id asperiores nulla <br></br>
            et quibusdam quia vel suscipit reiciendis ab velit vero ea
          </p>
          {/* <div className="flex justify-end">
            <button className="btnPrimary">Book a Call</button>
          </div> */}
        </div>
      </div>
    </div>
  );
}

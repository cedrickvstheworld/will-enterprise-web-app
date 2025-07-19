import styles from "./footer.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faTwitter,
  faLinkedin,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <div className={styles.footerContainer}>
      <div className={styles.groupA}>
        <div className={styles.sectionA}>
          <div>
            <img
              src="/images/will-build-logo.png" // or an external URL
              alt="Profile picture"
              width={180}
              height={180}
            />
          </div>
          <div className={styles.sectionA1}>
            <div className="space-y-2">
              <div>lorem</div>
              <div>dudeson</div>
              <div>vladiboy</div>
            </div>
            <div className="space-y-2">
              <div>contact us</div>
              <div>privacy policy</div>
              <div>cookie policy</div>
            </div>
            <div className="space-y-2">
              <div>contact us</div>
              <div>privacy policy</div>
              <div>cookie policy</div>
            </div>
          </div>
        </div>
        <div className={`${styles.sectionB}`}>
          <div>
            <h6>
              "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet,
              consectetur, adipisci velit..."
            </h6>
          </div>
          <div>vlad di boy</div>
        </div>
      </div>
      <div className="mt-15 flex justify-center space-x-4">
        <a>
          <FontAwesomeIcon
            icon={faFacebook}
            size="2x"
            style={{ color: "var(--gray-dark)" }}
          />
        </a>
        <a>
          <FontAwesomeIcon
            icon={faTwitter}
            size="2x"
            style={{ color: "var(--gray-dark)" }}
          />
        </a>
        <a>
          <FontAwesomeIcon
            icon={faInstagram}
            size="2x"
            style={{ color: "var(--gray-dark)" }}
          />
        </a>
        <a>
          <FontAwesomeIcon
            icon={faLinkedin}
            size="2x"
            style={{ color: "var(--gray-dark)" }}
          />
        </a>
        <a>
          <FontAwesomeIcon
            icon={faYoutube}
            size="2x"
            style={{ color: "var(--gray-dark)" }}
          />
        </a>
      </div>
    </div>
  );
}

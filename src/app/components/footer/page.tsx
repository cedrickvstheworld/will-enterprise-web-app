import styles from "./footer.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faTwitter,
  faLinkedin,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

export default function Footer() {
  return (
    <div className={styles.footerContainer}>
      <div className={styles.groupA}>
        <ul className="space-y-5 lg:space-y-0 lg:flex justify-center items-center space-x-8">
          <li>
            <Link className={styles.footerLinks} href={``} >About Us</Link>
          </li>
          <li>
            <Link className={styles.footerLinks} href={``} >Contact Will Enterprise</Link>
          </li>
          <li>
            <Link className={styles.footerLinks} href={``} >After Sales Support</Link>
          </li>
          <li>
            <Link className={styles.footerLinks} href={``} >Web Term of Use</Link>
          </li>
          <li>
            <Link className={styles.footerLinks} href={``} >Privacy Policy</Link>
          </li>
        </ul>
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
      <div className="mt-8">
        <ul className="space-y-5 lg:space-y-0 lg:flex space-x-10">
          <li>
            &copy; 2025 Will Enterprise. All rights reserved.
          </li>
          <li>
            Factory located in Shandong, China. Find our rep. offices in  Hong Kong - Singapore - Kazakhstan - United Arab Emirates - Spain - Mexico - Colombia
          </li>
        </ul>
      </div>
    </div>
  );
}

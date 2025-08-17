import TopNavA from "./top-nav-a/top-nav-a";
import TopNavB from "./top-nav-b/top-nav-b";
import styles from "./top-nav.module.css";

export default function TopNav() {
  return (
    <div className={styles.topNavContainer}>
      {/* <TopNavA /> */}
      <TopNavB />
      <div className={styles.navLogoContainer}>

      </div>
    </div>
  )
}

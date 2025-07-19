import styles from "./top-nav-b.module.css"

export default function TopNavB() {
  return (
    <nav className={styles.navbar}>
      <div className={`hidden lg:flex w-290 h-15 justify-items-center align-items-center`}>
          <a href="#" className={styles.navItem}>Company</a>
          <a href="#solutions" className={styles.navItem}>Solutions</a>
          <a href="#" className={styles.navItem}>Services</a>
          <a href="#" className={styles.navItem}>Careers</a>
          <a href="#" className={styles.navItem}>Sustainability</a>
          <a href="#" className={styles.navItem}>Contact</a>
      </div>
    </nav>
  )
}

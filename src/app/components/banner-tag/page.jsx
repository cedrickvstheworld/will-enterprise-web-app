import styles from "./banner-tag.module.css";

export default function BannerTag() {
  return (
    <div className={`space-y-5 ${styles.card}`}>
      <div>
        <h1 className={`text-4xl ${styles.title}`}>430+</h1>
        <span className={styles.content}>Projects Completed</span>
      </div>
      <div>
        <h1 className={`text-4xl ${styles.title}`}>20+</h1>
        <span className={styles.content}>Years of Experience</span>
      </div>
      <div>
        <h1 className={`text-4xl ${styles.title}`}>390+</h1>
        <span className={styles.content}>Happy Customers</span>
      </div>
    </div>
  )
}

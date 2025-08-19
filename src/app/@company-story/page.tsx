import styles from "./company-story.module.css";
export default function CompanyStory() {
  return (
    <div id="solutions" className={styles.companyStoryContainer}>
      <p className={`text-center ${styles.description}`}>
        <span className="font-bold">Since 1981</span>, Will Enterprise has evolved from a family business of steel structures, doors and windows  in Colombia<br></br>
        to a global leader in high-performance materials and sustainable manufacturing solutions. <br></br>
        Operating from our <span className="font-bold">60,000 m²</span> factory located in Linqu, China’s capital of the aluminum industry, we deliver <br></br>
        integrated <span className="font-bold">glass, steel and aluminum</span> solutions to <span className="font-bold">construction, industrial, and agricultural</span> sectors worldwide.
      </p>
    </div>
  )
}

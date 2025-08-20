import { ReactNode } from "react";
import styles from "./company-story.module.css";
export default function CompanyStory({content} : {content: ReactNode}) {
  return (
    <div id="solutions" className={styles.companyStoryContainer}>
      {content}
    </div>
  )
}

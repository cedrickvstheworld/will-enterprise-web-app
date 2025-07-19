"use client";
import { useEffect, useState } from "react";
import SolutionsItem, { ISolutionItem } from "./solutions-item";
import styles from "./solutions.module.css";
import { SOLUTIONS } from "@/utils/services/products";

export default function Solutions() {
  const [solutions, setSolutions] = useState<ISolutionItem[]>([]);

  useEffect(() => {
    setSolutions(() => SOLUTIONS);
  }, []);

  return (
    <div id="solutions" className={styles.solutionsContainer}>
      <h1 className={`text-4xl ${styles.heading}`}>Solutions</h1>
      <p className={`text-center ${styles.description}`}>
        Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam
        quia vel suscipit reiciendis ab velit vero ea tempora <br></br>
        accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum
        galisum.
      </p>
      <div className={`space-y-2 ${styles.solutionsItemContainer}`}>
        {solutions.map((s) => (
          <SolutionsItem key={s.name} props={s} />
        ))}
      </div>
    </div>
  );
}

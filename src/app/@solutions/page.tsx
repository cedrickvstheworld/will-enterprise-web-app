"use client";
import { useEffect, useState } from "react";
import SolutionsItem from "./solutions-item";
import styles from "./solutions.module.css";
import { ISolutionItem, SOLUTIONS } from "@/utils/services/products";

export default function Solutions() {
  const [solutions, setSolutions] = useState<ISolutionItem[]>([]);

  useEffect(() => {
    setSolutions(() => SOLUTIONS);
  }, []);

  return (
    <div id="solutions" className={styles.solutionsContainer}>
      <div className={`space-y-2 ${styles.solutionsItemContainer}`}>
        {solutions.map((s, i) => (
          <SolutionsItem key={s.name} props={s} k={i} />
        ))}
      </div>
    </div>
  );
}

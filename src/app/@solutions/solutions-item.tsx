"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleChevronDown } from "@fortawesome/free-solid-svg-icons";
import styles from "./solutions.module.css";
import Link from 'next/link';
import { useState } from "react";
import { ISolutionItem } from "@/utils/services/products";

export default function SolutionsItem({props}: {props: ISolutionItem}) {
  const [open, setOpen] = useState(false);

  const toggleAccordion = () => {
    setOpen(!open);
  };

  return (
    <div>
      <button onClick={toggleAccordion} className={`${styles.solutionsItem}`}>
        <div className="flex items-center justify-center pt-7 pb-4 px-5">
          <div className={`text-left ${styles.solutionsLogo}`}><span className={`text-3xl md:text-4xl ${styles.heading}`}>WILL</span> <span className={`text-3xl md:text-4xl uppercase font-gotham`}>{props.name}</span></div>
          <span
            className={`transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          >
            <FontAwesomeIcon
              icon={faCircleChevronDown}
              size="2x"
              style={{ color: "var(--dark)" }}
            />
          </span>
        </div>
        <div
          className={`${styles.itemContent} ${open ? "" : "hidden"} overflow-hidden text-left transition-all duration-300 ease-in-out ${
            open ? "max-h-auto" : "max-h-0"
          }`}
        >
          <div className="text-lg pb-5">
            <h1 className={`text-center text-2xl ${styles.headingSolutions}`}>{props.descriptionHeader}</h1>
            <p className={`pl-50 pr-50 text-center ${styles.descriptionSolutions}`}>{props.description}</p>
            {/* <ul>
              {props.solutions.map((s, i) => (
                <li key={i}>
                  <a>{s}</a>
                </li>
              ))}
            </ul> */}
            <div className={styles.itemsContainer}>
              {props.solutions.map((s, i) => (
                <div key={i} className={styles.item}>
                  <Link href={`/product/${s.id}`} className={`cursor-pointer ${styles.itemNameContainer}`}>{s.name}</Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

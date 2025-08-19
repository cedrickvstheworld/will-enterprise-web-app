"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import styles from "./solutions.module.css";
import Link from "next/link";
import { useState } from "react";
import { ISolutionItem } from "@/utils/services/products";

export default function SolutionsItem({ props, k }: { props: ISolutionItem, k: number }) {
  const [open, setOpen] = useState(false);

  const toggleAccordion = () => {
    setOpen(!open);
  };

  return (
    <div>
      <button onClick={toggleAccordion} className={`${styles.solutionsItem}`}>
        <div className={`flex items-center justify-center pt-7 pb-4 px-5 ${styles.collapsibleHeaderContainer}`}>
          <div className={`${styles.order} mr-5`} style={{ color: "var(--dark)" }}>
            <h1 className={`text-xl md:text-2xl`}>0{k + 1}</h1>
          </div>
          <div className={`text-left ${styles.solutionsLogo}`}>
            <span className={`text-3xl md:text-4xl ${styles.heading}`}>
              WILL
            </span>{" "}
            <span
              style={{ color: "var(--dark)" }}
              className={`text-3xl md:text-4xl uppercase font-gotham`}
            >
              {props.name}
            </span>
            <p style={{ color: "var(--gray-dark)" }} className="font-bold">{props.description}</p>
          </div>
          <span
            className={`transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          >
            <FontAwesomeIcon
              icon={faPlus}
              size="2x"
              style={{ color: "var(--dark)" }}
            />
          </span>
        </div>
        <div
          className={`${styles.itemContent} ${
            open ? "" : "hidden"
          } overflow-hidden text-left transition-all duration-300 ease-in-out ${
            open ? "max-h-auto" : "max-h-0"
          }`}
        >
          <div className="text-lg pb-5">
            <ul className="space-y-8">
              {props.solutions.map((s, i) => (
                <li key={i}>
                  <Link href={`/product/${s.id}`} className={`${styles.productsBtn} font-bold`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </button>
    </div>
  );
}

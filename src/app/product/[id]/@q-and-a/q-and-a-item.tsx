"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import styles from "./q-and-a.module.css";
import { useState } from "react";

export interface IQAItem {
  question: string;
  answer: string;
}

export default function QAItem({ props }: { props: IQAItem }) {
  const [open, setOpen] = useState(false);

  const toggleAccordion = () => {
    setOpen(!open);
  };

  return (
    <div>
      <button onClick={toggleAccordion} className={`${styles.qaItem}`}>
        <div className="flex items-center justify-center pt-4 pb-2 px-5">
          <div className={`text-left ${styles.qaLogo}`}>
            <span className={`font-gotham`}>
              {props.question}
            </span>
          </div>
          <span
            className={`transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          >
            <FontAwesomeIcon
              icon={faPlus}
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
            <p>{props.answer}</p>
          </div>
        </div>
      </button>
    </div>
  );
}

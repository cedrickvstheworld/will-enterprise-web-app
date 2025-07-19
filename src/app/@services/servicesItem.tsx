"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleChevronDown } from "@fortawesome/free-solid-svg-icons";
import styles from "./services.module.css";

import { useState } from "react";

export interface IServiceItem {
  title: string;
  content: string;
}

export default function ServicesItem({ props }: { props: IServiceItem }) {
  const [open, setOpen] = useState(false);

  const toggleAccordion = () => {
    setOpen(!open);
  };

  return (
    <div>
      <button onClick={toggleAccordion} className={`${styles.servicesItem}`}>
        <div className="flex items-center justify-center pt-4 pb-2 px-5">
          <div className={`text-left ${styles.servicesLogo}`}>
            <span className={`text-3xl md:text-4xl uppercase font-gotham`}>
              {props.title}
            </span>
          </div>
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
          className={`${styles.itemContent} ${
            open ? "" : "hidden"
          } overflow-hidden text-left transition-all duration-300 ease-in-out ${
            open ? "max-h-auto" : "max-h-0"
          }`}
        >
          <div className="text-lg pb-5">
            <p>{props.content}</p>
          </div>
        </div>
      </button>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import styles from "./services.module.css";
import ServicesItem, { IServiceItem } from "./servicesItem";
import { serialize } from "v8";
import Link from "next/link";

export default function Services() {
  const [services, setServices] = useState<IServiceItem[]>([]);

  useEffect(() => {
    setServices(() => {
      return [
        {
          title: "B2B Trading",
          content:
            "Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam quia vel suscipit reiciendis ab velit vero ea tempora accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum. ",
        },
        {
          title: "Industrial Procurement",
          content:
            "Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam quia vel suscipit reiciendis ab velit vero ea tempora accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum. ",
        },
        {
          title: "Sea Freight Logistics",
          content:
            "Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam quia vel suscipit reiciendis ab velit vero ea tempora accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum. ",
        },
      ];
    });
  }, []);

  return (
    <div id="services" className={styles.servicesContainer}>
      <div className={styles.addedValueServicesCard}>
        <h1 className={`text-2xl md:text-4xl ${styles.heading}`}>Added Value Services</h1>
        <ul className="space-y-8 lg:space-y-0 mt-10 lg:flex lg:space-x-10">
          {services.map((s, k) => (
            <li key={k}>
              <Link href={``} className={`${styles.servicesBtn} font-bold`}>{s.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

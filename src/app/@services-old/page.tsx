'use client'
import { useEffect, useState } from "react";
import styles from "./services.module.css";
import ServicesItem, { IServiceItem } from "./servicesItem";
import { serialize } from "v8";

export default function Services() {
  const [services, setServices] = useState<IServiceItem[]>([])

  useEffect(() => {
    setServices(() => {
      return [
        {
          title: "B2B Trading",
          content: "Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam quia vel suscipit reiciendis ab velit vero ea tempora accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum. "
        },
        {
          title: "B2B Trading",
          content: "Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam quia vel suscipit reiciendis ab velit vero ea tempora accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum. "
        },
        {
          title: "B2B Trading",
          content: "Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam quia vel suscipit reiciendis ab velit vero ea tempora accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum. "
        },
      ]
    })
  }, []);

  return (
    <div id="services" className={styles.servicesContainer}>
      <h1 className={`text-center text-4xl ${styles.heading}`}>
        Services
      </h1>
      <p className={`text-center ${styles.description}`}>
        Aut cumque quia aut temporibus natus id asperiores nulla et quibusdam quia vel suscipit reiciendis ab velit vero ea tempora <br></br>
        accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum. 
      </p>
      <div className={styles.servicesItemContainer}>
        {services.map((s, i) => (
          <ServicesItem key={i} props={s} />
        ))}
      </div>
    </div>
  )
}

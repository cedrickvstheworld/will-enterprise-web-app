import { IWhyChooseItem } from "@/utils/services/products";
import styles from "./why-choose-will.module.css";

export default function WhyChooseWill({
  whyChoose,
}: {
  whyChoose: IWhyChooseItem[];
}) {
  return (
    <div className={`space-y-5 ${styles.container}`}>
      <h1 className={`text-2xl mb-10 ${styles.heading}`}>
        Why Choose Will Enterprise
      </h1>
      <div className={styles.whyChooseItemsContainer}>
        {whyChoose.map((item, i) => {
          return (
            <div key={i} className={styles.whyChooseItem}>
              <h1 className={`text-center ${styles.heading}`}>{item.title}</h1>
              <p className={`text-center ${styles.description}`}>
                {item.content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

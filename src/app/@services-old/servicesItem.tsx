
import styles from "./services.module.css";

export interface IServiceItem {
  title: string;
  content: string;
}

export default function ServicesItem({props}: {props: IServiceItem}) {
  return (
    <div className={`${styles.serviceItemCard}`}>
      <h1 className={`text-center text-4xl ${styles.heading}`}>
        {props.title}
      </h1>
      <p className={styles.cardDescription}>
        {props.content}
      </p>
      <div className="mobile-btn">
        <button className="btnPrimary">Book a Call</button>
      </div>
    </div>
  )
}

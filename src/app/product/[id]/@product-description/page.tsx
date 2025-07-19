import styles from "./product-description.module.css";

export default function ProductDescription({
  id,
  description,
}: {
  id: string;
  description: string;
}) {
  return (
    <div className={styles.productDescriptionContainer}>
      <div className={styles.videoDescriptionContainer}>
        <video
          className={`rounded-xl ${styles.video}`}
          controls
          muted
          loop
        >
          <source src="/videos/sample.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="space-y-5">
        <h1 className={`text-2xl ${styles.heading}`}>
          Introduction and Explanation
        </h1>
        <p className={styles.description}>{description}</p>
        <div className={`text-right md:text-left ${styles.bannerBtns}`}>
          <button className="btnInfo">Get a Quote</button>
        </div>
      </div>
    </div>
  );
}

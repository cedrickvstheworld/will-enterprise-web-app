import styles from "./product-banner.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { ISolutionsProduct } from "@/utils/services/products";

export default function ProductBanner({
  product,
}: {
  product: ISolutionsProduct;
}) {
  if (!product || !product.name) {
    return <div>Loading...</div>; // or fallback
  }
  return (
    <div>
      <div className={styles.productBannerHeading}>
        <div className={`space-y-2 md:space-y-5 ${styles.bannerDesciptionWrapper}`}>
          <h1 className={`text-2xl md:text-4xl lg:text-6xl uppercase ${styles.heading}`}>
            {product.name}
          </h1>
          <p
            className={`${styles.productBannerDescription}`}
            dangerouslySetInnerHTML={{ __html: product.descriptionA }}
          />
          <div className={`mt-5 lg:mt-10 text-right md:text-left ${styles.bannerBtns}`}>
            <button className="btnPrimary">Get Custom Quote</button>
          </div>
        </div>
        <div className={styles.productBannerFooter}>
          <div>
            <p>
              <span className="font-bold">Manufacturing Capacity:</span>&nbsp;
              60,000 metric tons / month
            </p>
          </div>
          <div className={styles.bannerFooterCertifications}>
            <p>
              ISO9001 | ISO14001 | ISO45001 | ISO5001 | API5CT | BSI |FPC | ABS
              | SNI | CNAS | CE EN10219
            </p>
            <FontAwesomeIcon icon={faCheck} size="2x" />
          </div>
        </div>
      </div>
      <div className={styles.productBannerFooterMobile}>
        <div>
          <p>
            <span className="font-bold">Manufacturing Capacity:</span>&nbsp;
            60,000 metric tons / month
          </p>
        </div>
        <div className={styles.bannerFooterCertificationsMobile}>
          <p>
            ISO9001 | ISO14001 | ISO45001 | ISO5001 | API5CT | BSI |FPC | ABS |
            SNI | CNAS | CE EN10219
          </p>
          <FontAwesomeIcon
            icon={faCheck}
            size="2x"
          />
        </div>
      </div>
    </div>
  );
}

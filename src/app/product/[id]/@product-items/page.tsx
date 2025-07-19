import Images from "./@images/page";
import styles from "./product-items.module.css";

interface IProductItem {
  id: string;
  name: string;
  description: string;
  images: string[];
}

const itemDescription = (name: string, description: string) => {
  return (
    <div className="text-left space-y-5">
      <h1 className={`text-2xl ${styles.heading}`}>{name}</h1>
      <p className={styles.description}>{description}</p>
      <div className={`text-right md:text-left ${styles.bannerBtns}`}>
        <button className="btnPrimary">Learn More</button>
      </div>
    </div>
  );
};

const itemMobileComponent = (name: string, description: string, images: string[]) => {
  return (
    <div className="text-left space-y-5">
      <h1 className={`text-2xl ${styles.heading}`}>{name}</h1>
      <Images images={images} />
      <p className={styles.description}>{description}</p>
      <div className={`text-right md:text-left ${styles.bannerBtns}`}>
        <button className="btnPrimary">Learn More</button>
      </div>
    </div>
  );
};

export default function ProductItem({ items }: { items: IProductItem[] }) {
  return (
    <div className={styles.productItemContainer}>
      <div className={`lg:text-center ${styles.heading}`}>
        <h1 className={`text-4xl mb-5 md:mb-10 lg:mb-20 ${styles.heading}`}>
          Our Steel Products
        </h1>
      </div>
      <div
        className={`hidden lg:grid space-y-10 lg:space-y-20 ${styles.itemsContainer}`}
      >
        {items
          ? items.map((item, i) => {
              if (i % 2 === 0) {
                return (
                  <div key={i} className={styles.itemContainer}>
                    {itemDescription(item.name, item.description)}
                    <div>
                      <Images images={item.images} />
                    </div>
                  </div>
                );
              } else {
                return (
                  <div key={i} className={styles.itemContainer}>
                    <div>
                      <Images images={item.images} />
                    </div>
                    {itemDescription(item.name, item.description)}
                  </div>
                );
              }
            })
          : null}
      </div>
      <div
        className={`grid lg:hidden space-y-5 ${styles.itemsContainerMobile}`}
      >
        {items
          ? items.map((item, i) => {
              return (
                <div key={i} className={styles.itemContainerMobile}>
                  {itemMobileComponent(item.name, item.description, item.images)}
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
}

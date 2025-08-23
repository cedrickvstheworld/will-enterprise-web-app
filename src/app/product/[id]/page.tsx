import { findProductById, ISolutionsProduct } from "@/utils/services/products";
import ProductBanner from "./@product-banner/page";
import ProductDescription from "./@product-description/page";
import ProductItem from "./@product-items/page";
import WhyChooseWill from "@/app/components/why-choose-will/page";
import ShippingAndLogistics from "@/app/components/shipping-and-logistics/page";
import CertificationsAndRatings from "@/app/components/certifications-and-ratings/page";
import QAndA from "./@q-and-a/page";
import styles from "./product.module.css";
import CompanyStory from "@/app/components/company-story/page";
import Carousel from "@/app/components/carousel/page";
import { FACILITIES_IMAGES } from "@/utils/constants";

interface ProductPageProps {
  params: { id: string };
}

export default async function Product({ params }: ProductPageProps) {
  const { id } = await params;
  let product: ISolutionsProduct = {
    name: "accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum",
    id: "ea4d1264-5f89-4701-a8a5-2193d2c4641a",
    descriptionA:
      "Our STEEL product ranges includes <b>steel coils, pipes, and beams</b>, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
    descriptionB:
      "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
    products: [
      {
        id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
        name: "Steel Pipes",
        description:
          "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
        images: [
          "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
          "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
          "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
          "https://images.pexels.com/photos/34950/pexels-photo.jpg",
        ],
      },
      {
        id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
        name: "Steel Coils",
        description:
          "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
        images: [
          "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
          "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
          "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
          "https://images.pexels.com/photos/34950/pexels-photo.jpg",
        ],
      },
    ],
  };
  const p = findProductById(id);
  if (p) {
    product = p;
  }

  // set placeholders if no product for failsafe render
  if (!product) {
    return (
    <div>
      product not found
    </div>
    );
  }
  return (
    <div>
      <ProductBanner product={product} />
            <CompanyStory content={<p className="mt-[10px] text-justify lg:text-center font-[Gotham] text-[var(--dark)]">
              Will Enterprise delivers a comprehensive portfolio of high-performance aluminum products, including<br></br>
              profiles, bars, coils, sheets, and plates. Engineered for precision and durability, our aluminum solutions offer<br></br>
              superior strength-to-weight ratios, exceptional corrosion resistance, and infinite recyclability.
            </p>} />
      <ProductDescription id={id} description={product.descriptionB} />/
      <ProductItem items={product.products} />
      {product.whyChoose ? <WhyChooseWill whyChoose={product.whyChoose} /> : null}
      <ShippingAndLogistics />
      <CertificationsAndRatings />
      <QAndA />
      <Carousel
        images={FACILITIES_IMAGES}
        title="Related Products"
      />
    </div>
  );
}

import { FACILITIES_IMAGES, SUCCESS_CASES_IMAGES } from "@/utils/constants";
import Banner from "./@banner/page";
import CompanyStory from "./components/company-story/page";
import Services from "./@services/page";
import Solutions from "./@solutions/page";
import Carousel from "./components/carousel/page";

export default function Home() {
  return (
    <div>
      <Banner />
      <CompanyStory content={<p className="mt-[10px] text-justify lg:text-center font-[Gotham] text-[var(--dark)]">
        <span className="font-bold">Since 1981</span>, Will Enterprise has evolved from a family business of steel structures, doors and windows  in Colombia<br></br>
        to a global leader in high-performance materials and sustainable manufacturing solutions. <br></br>
        Operating from our <span className="font-bold">60,000 m²</span> factory located in Linqu, China’s capital of the aluminum industry, we deliver <br></br>
        integrated <span className="font-bold">glass, steel and aluminum</span> solutions to <span className="font-bold">construction, industrial, and agricultural</span> sectors worldwide.
      </p>} />
      <Solutions />
      <Carousel
        images={FACILITIES_IMAGES}
        title="State-Of-The-Art Manufacturing Facilities"
      />
      <Carousel
        images={SUCCESS_CASES_IMAGES}
        title="Success Cases"
      />
      <CompanyStory content={<p className="text-justify lg:text-center font-[Gotham] text-[var(--dark)]">
        To maximize our clients' efficiency in their supply chain, Will Enterprise offers comprehensive support in <br></br>
        the procurement and logistics of products related to our industries, guaranteeing the same rigorous, <br></br>
        industrial-grade quality control across all processes, as we apply to our own manufactured solutions.
      </p>} />
      <Services />
      <CompanyStory content={<p className="text-justify lg:text-center font-[Gotham] text-[var(--dark)]">
        "Our <span className="italic">will</span> to grow is fueled by our partners' success. We understand that when they grow, we grow together"
      </p>} />
    </div>
  );
}

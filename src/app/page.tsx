import Banner from "./@banner/page"
import CompanyStory from "./@company-story/page";
import RecentProjects from "./@recent-projects/page";
import Services from "./@services/page";
import Solutions from "./@solutions/page";

export default function Home() {
  return (
    <div>
      <Banner />
      <CompanyStory />
      <Solutions />
      <RecentProjects />
      <Services />
    </div>
  );
}

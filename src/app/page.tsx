import Banner from "./@banner/page"
import RecentProjects from "./@recent-projects/page";
import Services from "./@services/page";
import Solutions from "./@solutions/page";

export default function Home() {
  return (
    <div>
      <Banner />
      <Solutions />
      <RecentProjects />
      <Services />
    </div>
  );
}

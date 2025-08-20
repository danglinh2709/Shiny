import HeroFeatured from "../Home/components/HeroFeatured";
import Benefits from "../Home/components/Benefit";
import HistoryIntro from "../Home/components/HistoryIntro";
import FeaturedProducts from "../Home/components/FeaturedProducts";
import Blog from "../Home/components/Blog";
import SuperCombo from "./components/SuperCombo";
import SectionBonus from "./components/SectionBonus";

export default function HomePage() {
  return (
    <>
      <HeroFeatured />
      <Benefits />
      <HistoryIntro />
      <FeaturedProducts />
      <SuperCombo />
      <SectionBonus />
      <Blog />
    </>
  );
}

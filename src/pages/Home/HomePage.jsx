import HeroFeatured from "./components/HeroFeatured";
import Benefits from "./components/Benefit";
import HistoryIntro from "./components/HistoryIntro";
import FeaturedProducts from "./components/FeaturedProducts";
import Blog from "./components/Blog";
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

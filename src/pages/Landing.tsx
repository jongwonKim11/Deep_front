import LandingParallax from "@components/landing/LandingParallax";
import LandingProduct from "@components/landing/LandingProduct";
import LandingReview from "@components/landing/LandingReview";
import LandingVideo from "@components/landing/LandingVideo";
import MainBanner from "@components/landing/MainBanner";

const Landing = () => {
  return(
    <div className="landgin">
      <MainBanner/>
      <LandingParallax />
      <LandingProduct />
      <LandingVideo />
      <LandingReview />
    </div>
  );
}

export default Landing;
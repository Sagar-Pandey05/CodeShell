import HeroSection from "../components/home/HeroSection";
import Features from "../components/home/Features";
import PopularCourses from "../components/home/PopularCourses";
import Testimonials from "../components/home/Testimonials";
import CallToAction from "../components/home/CallToAction";
import LearningJourney from "../components/home/LearningJourney";
import Newsletter from "../components/home/Newsletter";

const Home = () => {
  return (
    <>
      <HeroSection />
      <Features />
      <PopularCourses />
      <Testimonials />
      <CallToAction />
      <LearningJourney />
      <Newsletter />
    </>
  );
};

export default Home;

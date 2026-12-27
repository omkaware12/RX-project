import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";

import HeroSection from "../components/HeroSection";
import HospitalUpdates from "../components/HospitalUpdates";
import OurClients from "../components/OurClients";
import HealthcareCategories from "../components/HealthcareCategories";
import JobsOfTheDay from "../components/JobsOfTheDay";

const HomePage = () => {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <HospitalUpdates />
        <OurClients />
        <JobsOfTheDay />
        <HealthcareCategories />
      </main>

      <Footer />
    </>
  );
};

export default HomePage;
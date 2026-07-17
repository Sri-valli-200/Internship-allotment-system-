import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import FeaturedCategories from "../components/FeaturedCategories";
import InternshipSection from "../components/InternshipSection";
import TopCompanies from "../components/TopCompanies";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <FeaturedCategories />
      <InternshipSection />
      <TopCompanies />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}

export default Home;
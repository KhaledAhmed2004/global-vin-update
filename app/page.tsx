import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import DataSources from "@/components/DataSources";
import WhyChooseUs from "@/components/WhyChooseUs";
import MarketBooming from "@/components/MarketBooming";
import FranchiseMetrics from "@/components/FranchiseMetrics";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <WhoWeAre />
      <DataSources />
      <WhyChooseUs />
      <MarketBooming />
      <FranchiseMetrics />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </div>
  );
}

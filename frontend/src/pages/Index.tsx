import HeroSection from "@/components/home/HeroSection";
import SeasonStrip from "@/components/home/SeasonStrip";
import FeaturesSection from "@/components/home/FeaturesSection";
import ImpactSection from "@/components/home/ImpactSection";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      <SeasonStrip />
      <FeaturesSection />
      <ImpactSection />
      <Footer />
    </div>
  );
};

export default Index;
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PhotoStrip from "@/components/PhotoStrip";
import EditionsSection from "@/components/EditionsSection";
import MissionSection from "@/components/MissionSection";
import GroupPhotos from "@/components/GroupPhotos";
import BuildersSection from "@/components/BuildersSection";
import QuoteSection from "@/components/QuoteSection";
import PartnersSection from "@/components/PartnersSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PhotoStrip />
      <EditionsSection />
      <MissionSection />
      <GroupPhotos />
      <BuildersSection />
      <QuoteSection />
      <PartnersSection />
      <Footer />
    </div>
  );
};

export default Index;

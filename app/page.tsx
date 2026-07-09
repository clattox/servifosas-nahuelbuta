import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutUs from "@/components/AboutUs";
import ServicesGrid from "@/components/ServicesGrid";
import FleetAndEquipment from "@/components/FleetAndEquipment";
import TrustBadge from "@/components/TrustBadge";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutUs />
      <ServicesGrid />
      <FleetAndEquipment />
      <TrustBadge />
      <Footer />
    </main>
  );
}

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ClientsCarousel from "@/components/ClientsCarousel";
import AboutUs from "@/components/AboutUs";
import ServicesGrid from "@/components/ServicesGrid";
import BanosQuimicos from "@/components/BanosQuimicos";
import FleetAndEquipment from "@/components/FleetAndEquipment";
import TrustBadge from "@/components/TrustBadge";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ClientsCarousel />
      <AboutUs />
      <ServicesGrid />
      <BanosQuimicos />
      <FleetAndEquipment />
      <TrustBadge />
      <Experience />
      <Gallery />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

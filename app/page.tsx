import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ClientsCarousel from "@/components/ClientsCarousel";
import AboutUs from "@/components/AboutUs";
import ServicesGrid from "@/components/ServicesGrid";
import BanosQuimicos from "@/components/BanosQuimicos";
import HowWeWork from "@/components/HowWeWork";
import FleetAndEquipment from "@/components/FleetAndEquipment";
import TrustBadge from "@/components/TrustBadge";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";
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
      <HowWeWork />
      <FleetAndEquipment />
      <TrustBadge />
      <Experience />
      <Gallery />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

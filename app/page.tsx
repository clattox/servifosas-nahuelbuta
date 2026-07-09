import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import RouteDiagram from "@/components/RouteDiagram";
import AboutUs from "@/components/AboutUs";
import ServicesGrid from "@/components/ServicesGrid";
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
      <section className="bg-paper py-16 sm:py-20 px-5 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <RouteDiagram className="w-full min-w-[560px] h-auto" />
        </div>
      </section>
      <AboutUs />
      <ServicesGrid />
      <FleetAndEquipment />
      <TrustBadge />
      <Experience />
      <Gallery />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

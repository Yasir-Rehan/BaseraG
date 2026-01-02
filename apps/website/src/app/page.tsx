import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HostsSection from "@/components/HostsSection";
import ListingGrid from "@/components/ListingGrid";
import Navbar from "@/components/Navbar";
import PersonaSection from "@/components/PersonaSection";
import SolutionSection from "@/components/SolutionSection";
import TrustSection from "@/components/TrustSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      {/* <ListingGrid /> Removed as per user request */}
      <SolutionSection />
      <TrustSection />
      <PersonaSection />
      <HostsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

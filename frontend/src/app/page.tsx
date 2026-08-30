import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import CoffeeShowcase from "@/components/CoffeeShowcase";
import CoffeeStory from "@/components/CoffeeStory";
import PremiumBlendSection from "@/components/PremiumBlendSection";
import AppDownload from "@/components/AppDownload";
import Testimonials from "@/components/Testimonials";
import InstagramGrid from "@/components/InstagramGrid";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-espresso relative overflow-hidden">
      <Navbar />
      <HeroSection />
      <Marquee />
      <CoffeeShowcase />
      <CoffeeStory />
      <PremiumBlendSection />
      <AppDownload />
      <Testimonials />
      <InstagramGrid />
      <ContactSection />
      <Footer />
    </main>
  );
}

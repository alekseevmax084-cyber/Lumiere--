import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MannequinSection from "@/components/MannequinSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BookingSection from "@/components/BookingSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MannequinSection />
        <ServicesSection />
        <TeamSection />
        <GallerySection />
        <TestimonialsSection />
        <BookingSection />
        <BlogSection />
      </main>
      <Footer />
    </>
  );
}

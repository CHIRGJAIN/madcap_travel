import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import PopularDestinations from "@/components/sections/PopularDestinations";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import OffersCarousel from "@/components/sections/OffersCarousel";
import Testimonials from "@/components/sections/Testimonials";
import Services from "@/components/sections/Services";
import BlogPreview from "@/components/sections/BlogPreview";
import Newsletter from "@/components/sections/Newsletter";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import LoginModal from "@/components/shared/LoginModal";
import InquiryDrawer from "@/components/shared/InquiryDrawer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <main>
      <Hero />
      <PopularDestinations />
      <WhyChooseUs />
      <OffersCarousel />
      <Testimonials />
      <Services />
      <BlogPreview />
      <Newsletter />
    </main>
    <Footer />
    <WhatsAppCTA />
    <LoginModal />
    <InquiryDrawer />
  </div>
);

export default Index;

import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import FeaturedDishes from "@/components/home/FeaturedDishes";
import EventsPreview from "@/components/home/EventsPreview";
import CTABanner from "@/components/home/CTABanner";
import ReviewsSection from "@/components/home/ReviewsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturedDishes />
      <EventsPreview />
      <ReviewsSection />
      <CTABanner />
    </>
  );
}

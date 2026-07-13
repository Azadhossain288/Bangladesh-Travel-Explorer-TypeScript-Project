import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedSpots from "@/components/home/FeaturedSpots";
import Stats from "@/components/home/Stats";
import WhyExplore from "@/components/home/WhyExplore";
import Testimonials from "@/components/home/Testimonials";
import BlogHighlights from "@/components/home/BlogHighlights";
import Newsletter from "@/components/home/Newsletter";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Categories />
      <FeaturedSpots />
      <Stats />
      <WhyExplore />
      <Testimonials />
      <BlogHighlights />
      <Newsletter />
      <CTASection />
    </div>
  );
}

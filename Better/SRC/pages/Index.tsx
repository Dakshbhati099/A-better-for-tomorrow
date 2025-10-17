import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import ImpactPillars from "@/components/ImpactPillars";
import ImpactStats from "@/components/ImpactStats";
import Approach from "@/components/Approach";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import BlogPreview from "@/components/BlogPreview";
import FAQ from "@/components/FAQ";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Mission />
      <ImpactPillars />
      <ImpactStats />
      <Approach />
      <Testimonials />
      <Team />
      <BlogPreview />
      <FAQ />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Index;

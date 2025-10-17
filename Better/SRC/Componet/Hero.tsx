import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-future.jpg";

const Hero = () => {
  const { toast } = useToast();

  const handleGetInvolved = () => {
    toast({
      title: "Welcome aboard! 🌱",
      description: "We'll connect you with opportunities to make a difference.",
    });
  };

  const handleLearnMore = () => {
    const missionSection = document.querySelector('#mission');
    missionSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="A sustainable future with green forests and modern eco-friendly architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Building a Better Tomorrow
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
          Join us in creating sustainable solutions for a thriving planet. 
          Together, we can make a lasting impact on our world and future generations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            onClick={handleGetInvolved}
            className="bg-gradient-hero hover:shadow-glow transition-all duration-300 text-lg px-8 hover:scale-105"
          >
            Get Involved
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={handleLearnMore}
            className="border-2 hover:bg-primary/10 text-lg px-8 hover:scale-105"
          >
            Learn More
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer hover:scale-110 transition-transform">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2 hover:border-primary transition-colors">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-float" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

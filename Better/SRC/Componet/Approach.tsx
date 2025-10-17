import { Card, CardContent } from "@/components/ui/card";
import { Target, Lightbulb, Rocket, CheckCircle } from "lucide-react";
import approachImage from "@/assets/approach-hero.jpg";

const steps = [
  {
    icon: Target,
    title: "Identify & Assess",
    description: "We identify critical environmental and social challenges through data-driven research and community input.",
  },
  {
    icon: Lightbulb,
    title: "Innovate Solutions",
    description: "Our team develops innovative, sustainable solutions tailored to each unique challenge.",
  },
  {
    icon: Rocket,
    title: "Implement & Scale",
    description: "We execute projects with precision and scale successful initiatives to maximize impact.",
  },
  {
    icon: CheckCircle,
    title: "Measure & Improve",
    description: "Continuous monitoring and improvement ensure lasting, meaningful results for communities.",
  },
];

const Approach = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Approach
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A systematic process for creating sustainable change
          </p>
        </div>

        <div className="mb-16 animate-scale-in">
          <div className="relative rounded-2xl overflow-hidden shadow-soft max-w-4xl mx-auto">
            <img
              src={approachImage}
              alt="Team members collaborating on environmental restoration project"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={index}
                className="border-2 hover:border-primary/50 transition-all duration-500 hover:shadow-glow hover:-translate-y-2 animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mx-auto w-16 h-16 rounded-full bg-gradient-accent flex items-center justify-center mb-4 shadow-glow group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Approach;

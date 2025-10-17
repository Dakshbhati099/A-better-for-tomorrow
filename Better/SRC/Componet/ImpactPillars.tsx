import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Users, Lightbulb } from "lucide-react";
import environmentImage from "@/assets/pillar-environment.jpg";
import communityImage from "@/assets/pillar-community.jpg";
import innovationImage from "@/assets/pillar-innovation.jpg";

const pillars = [
  {
    icon: Leaf,
    title: "Environmental Sustainability",
    description: "Protecting ecosystems, reducing carbon emissions, and promoting renewable energy solutions for a healthier planet.",
    image: environmentImage,
  },
  {
    icon: Users,
    title: "Community Empowerment",
    description: "Building inclusive communities, supporting education, and creating opportunities for everyone to thrive.",
    image: communityImage,
  },
  {
    icon: Lightbulb,
    title: "Innovation & Technology",
    description: "Leveraging cutting-edge technology and innovative thinking to solve complex global challenges.",
    image: innovationImage,
  },
];

const ImpactPillars = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Impact Areas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three core pillars guide our work toward a sustainable future
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Card 
                key={index}
                className="border-2 hover:border-primary/50 transition-all duration-500 hover:shadow-soft hover:-translate-y-3 animate-scale-in overflow-hidden group"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={pillar.image} 
                    alt={`${pillar.title} illustration`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center shadow-glow animate-float">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {pillar.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ImpactPillars;

import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    quote: "Joining this initiative has been life-changing. I've seen firsthand how small actions create massive impact.",
    author: "Sarah Johnson",
    role: "Community Volunteer",
    image: testimonial1,
  },
  {
    quote: "The dedication to sustainability and innovation is inspiring. Proud to be part of this movement.",
    author: "Michael Chen",
    role: "Environmental Advocate",
    image: testimonial2,
  },
  {
    quote: "Together we're building something meaningful. The future looks brighter because of this work.",
    author: "Emma Williams",
    role: "Project Coordinator",
    image: testimonial3,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Voices of Change
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from those making a difference every day
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-2 hover:border-primary/50 transition-all duration-500 hover:shadow-glow hover:-translate-y-2 animate-scale-in overflow-hidden group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardContent className="p-8">
                <Quote className="h-12 w-12 text-primary/20 mb-6 group-hover:text-primary/40 transition-colors duration-300" />
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={`Portrait of ${testimonial.author}`}
                      className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

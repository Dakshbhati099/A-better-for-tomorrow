import { Users } from "lucide-react";
import teamPhoto from "@/assets/team-photo.jpg";

const Team = () => {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-right order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-soft hover:shadow-glow transition-all duration-500 group">
              <img
                src={teamPhoto}
                alt="Diverse team members collaborating in modern eco-friendly workspace"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
          <div className="animate-fade-in-left order-1 md:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 animate-float">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">Meet Our Team</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Passionate People, Powerful Impact
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Our diverse team brings together experts from around the world, united by a shared
              vision of creating sustainable change. From environmental scientists to community
              organizers, each member plays a vital role in our mission.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Together, we're not just dreaming of a better tomorrow—we're building it today.
            </p>
            <div className="h-1 w-24 bg-gradient-accent rounded-full mt-8" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;

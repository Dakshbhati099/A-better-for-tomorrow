import missionPhoto from "@/assets/mission-photo.jpg";

const Mission = () => {
  return (
    <section id="mission" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Mission
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              We believe in the power of collective action to address the world's most pressing challenges. 
              Through innovation, collaboration, and unwavering commitment, we're working to create 
              sustainable solutions that benefit both people and planet.
            </p>
            <div className="h-1 w-24 bg-gradient-hero rounded-full" />
          </div>
          <div className="animate-fade-in-right">
            <div className="relative rounded-2xl overflow-hidden shadow-soft hover:shadow-glow transition-all duration-500 hover:scale-105">
              <img 
                src={missionPhoto} 
                alt="Diverse team planting trees together in a lush forest"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;

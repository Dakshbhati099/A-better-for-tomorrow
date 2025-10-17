const stats = [
  { value: "50K+", label: "Trees Planted" },
  { value: "100+", label: "Communities Reached" },
  { value: "500K", label: "Tons CO₂ Reduced" },
  { value: "25", label: "Countries Active" },
];

const ImpactStats = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Real change, measurable results
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center animate-slide-up group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-4xl md:text-6xl font-bold text-primary-foreground mb-2 transition-transform duration-300 group-hover:scale-110">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-primary-foreground/90 font-medium">
                {stat.label}
              </div>
              <div className="h-1 w-0 bg-primary-foreground mx-auto mt-3 rounded-full transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;

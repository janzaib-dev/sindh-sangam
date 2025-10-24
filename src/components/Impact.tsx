import { TrendingUp } from "lucide-react";

const Impact = () => {
  const stats = [
    { number: "500+", label: "Women Trained", description: "In various skills and programs" },
    { number: "50+", label: "Businesses Started", description: "Women-led enterprises" },
    { number: "100+", label: "Cultural Artifacts", description: "Preserved and promoted" },
    { number: "25+", label: "Villages Reached", description: "Across Thatta district" },
  ];

  return (
    <section className="py-20 bg-primary pattern-overlay relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <TrendingUp className="h-5 w-5 text-primary-foreground" />
            <span className="text-primary-foreground font-medium">Our Impact</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Making a Real Difference
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Together, we are transforming lives and strengthening our community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <p className="text-5xl md:text-6xl font-bold text-secondary mb-2">
                  {stat.number}
                </p>
                <p className="text-xl font-semibold text-primary-foreground mb-2">
                  {stat.label}
                </p>
                <p className="text-primary-foreground/80 text-sm">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;

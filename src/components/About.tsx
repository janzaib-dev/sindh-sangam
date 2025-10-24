import { Heart, Users, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-gradient">Mission</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We are dedicated to empowering women in Thatta, Sindh by preserving our rich cultural heritage 
            while creating pathways to education, economic independence, and community leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Cultural Pride</h3>
            <p className="text-muted-foreground leading-relaxed">
              Celebrating and preserving Sindhi traditions, crafts, and values that define our identity and heritage.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mb-6">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Skill Development</h3>
            <p className="text-muted-foreground leading-relaxed">
              Providing training in traditional crafts, modern skills, and entrepreneurship for economic empowerment.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mb-6">
              <Users className="h-8 w-8 text-secondary-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Community Building</h3>
            <p className="text-muted-foreground leading-relaxed">
              Creating supportive networks where women can learn, grow, and lead together in solidarity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

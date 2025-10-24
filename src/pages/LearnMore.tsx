import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Award, Users, BookOpen } from "lucide-react";
import educationImage from "@/assets/education-program.jpg";

const LearnMore = () => {
  const values = [
    {
      icon: Heart,
      title: "Cultural Preservation",
      description: "We honor and celebrate Sindhi traditions, crafts, and heritage while building modern opportunities.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Everything we do is centered around empowering our community and building supportive networks.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for the highest quality in our programs and support for every woman we serve.",
    },
    {
      icon: BookOpen,
      title: "Lifelong Learning",
      description: "Education is a continuous journey, and we provide ongoing opportunities for growth.",
    },
  ];

  const achievements = [
    { number: "500+", label: "Women Trained" },
    { number: "50+", label: "Workshops Conducted" },
    { number: "20+", label: "Craft Businesses Started" },
    { number: "100%", label: "Community Support" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              About <span className="text-gradient">Our Mission</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Empowering women in Thatta, Sindh through education, traditional crafts, and community building.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="p-10 hover:shadow-elegant transition-all duration-300 animate-fade-in">
              <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To empower women in Thatta by preserving Sindhi cultural heritage while creating pathways to education, economic independence, and leadership through skills training, community support, and sustainable opportunities.
              </p>
            </Card>
            <Card className="p-10 hover:shadow-elegant transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                A thriving community where every woman in Thatta has access to education, economic opportunities, and the resources to lead dignified lives while celebrating and preserving our rich Sindhi cultural heritage.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <img 
                  src={educationImage} 
                  alt="Women learning together" 
                  className="rounded-2xl shadow-elegant w-full h-auto"
                />
              </div>
              <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                  Founded in Thatta, Sindh, our organization was born from a deep commitment to preserve Sindhi culture while creating opportunities for women to thrive in modern society.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                  We recognized that many talented women in our community had skills in traditional crafts but lacked access to markets, education, and support networks. Our programs bridge this gap by combining cultural preservation with modern business skills.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Today, we serve hundreds of women through education programs, skills training, and community support initiatives, all while celebrating the rich heritage of Sindhi culture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card 
                  key={index} 
                  className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 bg-gradient-hero rounded-xl flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Our Impact in Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                  {achievement.number}
                </div>
                <div className="text-white/90 text-lg">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LearnMore;

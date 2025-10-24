import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Users, GraduationCap, Sparkles } from "lucide-react";

const Donation = () => {
  const donationOptions = [
    { amount: 500, impact: "Support one woman's skills training" },
    { amount: 2000, impact: "Fund educational materials for 10 women" },
    { amount: 5000, impact: "Sponsor a complete craft workshop" },
    { amount: 10000, impact: "Support a full empowerment program" },
  ];

  const impactAreas = [
    {
      icon: GraduationCap,
      title: "Education Programs",
      description: "Your donation provides literacy classes and vocational training",
    },
    {
      icon: Sparkles,
      title: "Skill Development",
      description: "Fund traditional craft workshops and modern skill training",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Build networks and support groups for women",
    },
    {
      icon: Heart,
      title: "Healthcare Access",
      description: "Provide health education and wellness programs",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Support <span className="text-gradient">Women Empowerment</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your generous contribution helps us empower women in Thatta through education, skills training, and community support.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Options */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">
            Choose Your Impact
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {donationOptions.map((option, index) => (
              <Card 
                key={index} 
                className="p-8 text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl font-bold text-gradient mb-4">
                  Rs. {option.amount.toLocaleString()}
                </div>
                <p className="text-muted-foreground mb-6">
                  {option.impact}
                </p>
                <Button className="w-full bg-gradient-hero text-white hover:opacity-90 transition-all duration-300">
                  Donate Now
                </Button>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Custom Amount
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">
            Where Your Donation Goes
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {impactAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div 
                  key={index} 
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6 shadow-elegant">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {area.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Ways to Help */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              Other Ways to Support
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 hover:shadow-elegant transition-all duration-300">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Volunteer
                </h3>
                <p className="text-muted-foreground mb-4">
                  Share your skills and time with our community
                </p>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </Card>
              <Card className="p-6 hover:shadow-elegant transition-all duration-300">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Sponsor a Program
                </h3>
                <p className="text-muted-foreground mb-4">
                  Fund a complete training or education initiative
                </p>
                <Button variant="outline" className="w-full">
                  Contact Us
                </Button>
              </Card>
              <Card className="p-6 hover:shadow-elegant transition-all duration-300">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Spread the Word
                </h3>
                <p className="text-muted-foreground mb-4">
                  Share our mission with your network
                </p>
                <Button variant="outline" className="w-full">
                  Share
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Donation;

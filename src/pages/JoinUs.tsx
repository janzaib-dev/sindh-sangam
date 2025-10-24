import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HandHeart, Users, BookOpen, Briefcase } from "lucide-react";

const JoinUs = () => {
  const opportunities = [
    {
      icon: HandHeart,
      title: "Volunteer",
      description: "Contribute your time and skills to teach, mentor, or support our programs.",
      commitment: "Flexible hours",
    },
    {
      icon: BookOpen,
      title: "Teach a Skill",
      description: "Share your expertise in crafts, business, technology, or other valuable skills.",
      commitment: "2-4 hours/week",
    },
    {
      icon: Users,
      title: "Mentor",
      description: "Guide and support women on their journey to empowerment and independence.",
      commitment: "1-2 hours/week",
    },
    {
      icon: Briefcase,
      title: "Partner",
      description: "Collaborate with us as an organization or business to expand our impact.",
      commitment: "Project-based",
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
              Join Our <span className="text-gradient">Mission</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Be part of the movement empowering women in Thatta through education, skills, and community support.
            </p>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">
            Ways to Get Involved
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {opportunities.map((opportunity, index) => {
              const Icon = opportunity.icon;
              return (
                <Card 
                  key={index} 
                  className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3">
                    {opportunity.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {opportunity.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-primary font-medium">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Commitment: {opportunity.commitment}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-foreground mb-12">
              Why Join Us?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center animate-fade-in">
                <div className="text-5xl mb-4">🌟</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Make Real Impact</h3>
                <p className="text-muted-foreground">
                  See the direct results of your contribution in women's lives
                </p>
              </div>
              <div className="text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <div className="text-5xl mb-4">🤝</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Build Community</h3>
                <p className="text-muted-foreground">
                  Connect with like-minded people passionate about empowerment
                </p>
              </div>
              <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <div className="text-5xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Learn & Grow</h3>
                <p className="text-muted-foreground">
                  Gain valuable experience in community development
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="p-10 shadow-elegant animate-fade-in">
              <h2 className="text-3xl font-bold text-foreground mb-2 text-center">
                Get Started Today
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Fill out this form and we'll get back to you within 48 hours
              </p>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name *
                    </label>
                    <Input placeholder="Your first name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name *
                    </label>
                    <Input placeholder="Your last name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input type="email" placeholder="your.email@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input type="tel" placeholder="+92 xxx xxxxxxx" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    How would you like to help? *
                  </label>
                  <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                    <option>Select an option</option>
                    <option>Volunteer</option>
                    <option>Teach a Skill</option>
                    <option>Mentor</option>
                    <option>Partner</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Tell us about yourself
                  </label>
                  <Textarea 
                    placeholder="Share your skills, experience, and why you want to join our mission..." 
                    rows={5}
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gradient-hero text-white hover:opacity-90 transition-all duration-300 hover:scale-105"
                >
                  Submit Application
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JoinUs;

import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Award, Heart, Sparkles } from "lucide-react";
import fatima from "@/assets/fatima.jpg";
import aiman from "@/assets/aiman.jpg";

const OurTeam = () => {
  const teamMamber = [
    {
      name: "Fatima",
      title: "Web Developer",
      img: fatima,
      achievement:
        "Designed and developed the entire website for the Women Empowerment project.",
      description:
        "Fatima played a key role in creating the website’s structure, layout, and design. She worked on bringing the idea of Sindhi culture and women empowerment to life through a user-friendly and creative web interface.",
      vision:
        "To use technology and creativity to highlight Sindh’s local culture and empower women through digital awareness and innovation.",
    },
    {
      name: "Aiman Fatima",
      title: "Digital Marketing Specialist",
      img: aiman,
      achievement:
        "Promoted the project through social media and online campaigns.",
      description:
        "Aiman focused on spreading awareness about the Women Empowerment project, managing online content, and connecting with the community through engaging posts and digital storytelling.",
      vision:
        "To inspire positive social change by using digital platforms to give a voice to local women and promote Sindh’s rich cultural heritage.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              The Faces Behind the{" "}
              <span className="text-gradient"> Vision</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Dedicated to empowering local women and showcasing the beauty of
              Sindh’s culture.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-12 max-w-6xl mx-auto">
            {teamMamber.map((leader, index) => (
              <Card
                key={index}
                className="p-8 md:p-10 hover:shadow-elegant transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/4 aspect-square overflow-hidden">
                    <img
                      src={leader.img}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/4">
                    <div className="flex items-start gap-4 mb-4">
                      <div>
                        <h3 className="text-3xl font-bold text-foreground mb-2">
                          {leader.name}
                        </h3>
                        <p className="text-xl text-primary font-semibold mb-1">
                          {leader.title}
                        </p>
                        <div className="flex items-center gap-2 text-secondary font-medium">
                          <span>{leader.achievement}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                      {leader.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurTeam;

import { BookOpen, Palette, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import educationImage from "@/assets/education-program.jpg";

const Programs = () => {
  const programs = [
    {
      icon: BookOpen,
      title: "Education & Literacy",
      description: "Providing access to quality education and literacy programs for women of all ages.",
      color: "bg-primary",
    },
    {
      icon: Palette,
      title: "Traditional Arts & Crafts",
      description: "Training in Sindhi embroidery, ajrak making, and other cultural crafts.",
      color: "bg-accent",
    },
    {
      icon: Briefcase,
      title: "Business & Entrepreneurship",
      description: "Supporting women to start and grow their own businesses with training and resources.",
      color: "bg-secondary",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-gradient">Programs</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive initiatives designed to empower women through education, skills, and opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="space-y-6">
            {programs.map((program, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`${program.color} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <program.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{program.title}</h3>
                      <p className="text-muted-foreground">{program.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="relative">
            <img
              src={educationImage}
              alt="Women learning together"
              className="rounded-2xl shadow-elegant w-full h-auto"
            />
            <div className="absolute -bottom-6 -right-6 bg-gradient-hero text-white p-6 rounded-xl shadow-elegant max-w-xs">
              <p className="text-3xl font-bold mb-1">500+</p>
              <p className="text-sm">Women Empowered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;

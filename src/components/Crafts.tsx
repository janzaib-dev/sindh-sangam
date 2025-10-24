import craftsImage from "@/assets/traditional-crafts.jpg";
import { Sparkles } from "lucide-react";

const Crafts = () => {
  const crafts = [
    {
      name: "Ajrak Making",
      description: "Traditional block printing technique creating iconic red and blue patterns",
    },
    {
      name: "Sindhi Embroidery",
      description: "Intricate needlework with mirror work and vibrant thread designs",
    },
    {
      name: "Ralli Quilts",
      description: "Colorful patchwork quilts representing Sindhi artistic heritage",
    },
    {
      name: "Pottery & Crafts",
      description: "Traditional clay work and handmade decorative items",
    },
  ];

  return (
    <section className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src={craftsImage}
              alt="Traditional Sindhi crafts"
              className="rounded-2xl shadow-elegant w-full h-auto"
            />
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="text-accent font-medium">Traditional Crafts</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Preserving Our <span className="text-gradient">Cultural Heritage</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our traditional crafts are more than beautiful art—they represent centuries of Sindhi culture, 
              wisdom, and identity. We train women in these time-honored techniques, ensuring they thrive 
              in the modern world.
            </p>

            <div className="space-y-6">
              {crafts.map((craft, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 group-hover:scale-150 transition-transform duration-300" />
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{craft.name}</h3>
                    <p className="text-muted-foreground">{craft.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Crafts;

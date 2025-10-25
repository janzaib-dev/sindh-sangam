import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Award, Heart, Sparkles } from "lucide-react";
import benazirBhutto from "@/assets/benazirBhutto.jpg";
import ruthpfao from "@/assets/ruthpfao.jpg";
import drfemida from "@/assets/drfemida.jpg";
import khishwarnaheed from "@/assets/khishwarnaheedjpg.jpg";
import shelaRaza from "@/assets/shelaRazajpg.jpg";
import tanzeelakhambrani from "@/assets/tanzeelakhambrani.jpg";

const WomenLeaders = () => {
  const leaders = [
    {
      name: "Benazir Bhutto",
      ig: benazirBhutto,
      title: "Former Prime Minister of Pakistan",
      achievement: "First woman to lead a Muslim-majority nation",
      description:
        "Born in Sindh, Benazir Bhutto broke barriers as Pakistan's first female Prime Minister, serving two terms and championing democracy, women's rights, and education.",
      legacy:
        "Her courage and dedication to democratic values continue to inspire women across Pakistan and the world.",
    },
    {
      name: "Ruth Pfau",
      ig: ruthpfao,

      title: "Leprosy Fighter & Humanitarian",
      achievement: "Mother Teresa of Pakistan",
      description:
        "German physician who devoted her life to fighting leprosy in Pakistan, particularly in Sindh. She established Marie Adelaide Leprosy Centre in Karachi.",
      legacy:
        "Treated over 50,000 leprosy patients and established 157 medical centers across Pakistan, becoming a symbol of compassion and service.",
    },
    {
      name: "Tanzeela Qambrani",
      ig: tanzeelakhambrani,

      title: "Member of Provincial Assembly, Sindh",
      achievement: "First Hindu Dalit woman legislator in Pakistan",
      description:
        "A voice for marginalized communities in Sindh, representing minorities and advocating for social justice, education, and women's empowerment.",
      legacy:
        "Breaking barriers and giving voice to underrepresented communities in Sindh's political landscape.",
    },
    {
      name: "Kishwar Naheed",
      ig: khishwarnaheed,
      title: "Poet & Feminist Icon",
      achievement: "Pioneer of feminist poetry in Urdu",
      description:
        "Born in Sindh, Kishwar Naheed is one of Pakistan's most celebrated feminist poets, using her voice to challenge patriarchy and advocate for women's rights.",
      legacy:
        "Her revolutionary poetry inspired generations to question social norms and fight for gender equality.",
    },
    {
      name: "Shehla Raza",
      ig: shelaRaza,

      title: "Politician & Women's Rights Activist",
      achievement: "Sindh Assembly Member & Minister",
      description:
        "A prominent voice in Sindh politics, dedicated to women's empowerment, education, and healthcare access for marginalized communities.",
      legacy:
        "Championing legislation for women's rights and social welfare programs across Sindh.",
    },
    {
      name: "Dr. Fehmida Mirza",
      ig: drfemida,

      title: "First Female Speaker of National Assembly",
      achievement: "Pioneering parliamentarian",
      description:
        "Hailing from a Sindhi political family, Dr. Fehmida Mirza made history as Pakistan's first female Speaker of the National Assembly.",
      legacy:
        "Paving the way for women's political participation and leadership at the highest levels of government.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Sindhi Women{" "}
              <span className="block mt-2">Who Changed History</span>
            </h1>
            <p className="text-xl text-white/90">
              Celebrating the remarkable women from Sindh who broke barriers,
              championed justice, and inspired generations.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Legacy of{" "}
              <span className="text-gradient">Courage & Leadership</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From political leadership to social reform, Sindhi women have been
              at the forefront of change in Pakistan. Their stories remind us
              that barriers are meant to be broken and that one woman's courage
              can inspire a nation.
            </p>
          </div>

          {/* Leaders Grid */}
          <div className="space-y-12 max-w-6xl mx-auto">
            {leaders.map((leader, index) => (
              <Card
                key={index}
                className="p-8 md:p-10 hover:shadow-elegant transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/4">
                    <div className="w-full h-80  bg-gradient-hero rounded-2xl shadow-elegant overflow-hidden">
                      <img
                        src={leader.ig}
                        alt={leader.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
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
                          <Award className="h-5 w-5" />
                          <span>{leader.achievement}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                      {leader.description}
                    </p>

                    <div className="bg-gradient-warm rounded-xl p-6 border-l-4 border-primary">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        <span className="font-semibold text-foreground">
                          Legacy
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {leader.legacy}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Be Part of the Next Chapter
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              These remarkable women showed us what's possible. Now it's our
              turn to empower the next generation of Sindhi women leaders
              through education, skills, and community support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/donate">
                <button className="px-8 py-4 bg-gradient-hero text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-elegant">
                  Support Our Mission
                </button>
              </a>
              <a href="/join">
                <button className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  Join Us Today
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WomenLeaders;

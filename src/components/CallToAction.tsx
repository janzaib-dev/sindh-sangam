import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA */}
          <div className="bg-gradient-hero rounded-3xl p-12 md:p-16 text-center mb-12 shadow-elegant pattern-overlay">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Join Us in Empowering Women
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Whether you want to volunteer, donate, or participate in our programs, 
              there are many ways to be part of this transformative journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 shadow-card transition-all duration-300 hover:scale-105"
              >
                Get Involved
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 text-lg px-8 py-6"
              >
                Support Us
              </Button>
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 text-center shadow-card hover:shadow-elegant transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Visit Us</h3>
              <p className="text-sm text-muted-foreground">Thatta, Sindh, Pakistan</p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center shadow-card hover:shadow-elegant transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
              <p className="text-sm text-muted-foreground">+92 XXX XXXXXXX</p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center shadow-card hover:shadow-elegant transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
              <p className="text-sm text-muted-foreground">info@womenthatta.org</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

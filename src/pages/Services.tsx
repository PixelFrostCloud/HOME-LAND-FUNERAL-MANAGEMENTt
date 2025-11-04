import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import casketImage from "@/assets/casket-flowers.jpg";
import urnImage from "@/assets/cremation-urn.jpg";
import candlesImage from "@/assets/memorial-candles.jpg";
import flowersImage from "@/assets/memorial-flowers.jpg";
import chapelImage from "@/assets/chapel-interior.jpg";
import gardenImage from "@/assets/memorial-garden.jpg";
import receptionImage from "@/assets/reception-room.jpg";

const Services = () => {
  const services = [
    {
      image: casketImage,
      title: "Traditional Burial",
      description: "Full-service burial with viewing, ceremony, and graveside service"
    },
    {
      image: urnImage,
      title: "Cremation Services",
      description: "Respectful cremation with memorial options"
    },
    {
      image: candlesImage,
      title: "Memorial Planning",
      description: "Personalized celebrations of life"
    },
    {
      image: flowersImage,
      title: "Floral Arrangements",
      description: "Beautiful tributes and sympathy flowers"
    },
    {
      image: chapelImage,
      title: "Chapel Services",
      description: "Elegant chapel for funeral ceremonies"
    },
    {
      image: gardenImage,
      title: "Memorial Gardens",
      description: "Peaceful outdoor memorial spaces"
    },
    {
      image: receptionImage,
      title: "Reception Services",
      description: "Comfortable gathering spaces for families"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={chapelImage}
              alt="Our Chapel" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-deep/60" />
          </div>
          
          <div className="relative z-10 text-center text-primary-foreground px-4">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Our Services
            </h1>
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              Compassionate care tailored to honor your loved one
            </p>
          </div>
        </section>

        {/* Services Gallery Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {services.map((service, index) => (
                <Card key={index} className="border-border overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-primary-foreground/90 text-sm">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Need Assistance?
              </h2>
              <p className="text-lg opacity-90 mb-8">
                Our compassionate team is here to help you understand your options and plan a meaningful service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <a href="tel:+256708331716" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Call +256 708 331 716
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/20">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;

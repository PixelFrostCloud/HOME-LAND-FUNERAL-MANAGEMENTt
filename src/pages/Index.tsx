import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Clock, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-funeral-home.jpg";
import doveImage from "@/assets/dove-peace.jpg";
import flowersImage from "@/assets/memorial-flowers.jpg";

const Index = () => {
  const services = [
    {
      icon: Heart,
      title: "Burial Services",
      description: "Traditional burial arrangements with dignity and respect for your loved one.",
    },
    {
      icon: Users,
      title: "Memorial Planning",
      description: "Personalized memorial services that celebrate a life well-lived.",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Available around the clock to assist you during difficult times.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Home Land Funeral Home" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 to-navy-deep/60" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 fade-in">
              Compassionate Care in Your Time of Need
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90 fade-in">
              Honoring lives with dignity, respect, and professional service. We're here to guide you through every step.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
              <Button asChild size="lg" variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/20">
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-cream">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                At Home Land Funeral Management, we understand that losing a loved one is one of life's most challenging experiences. 
                Our mission is to provide compassionate, professional funeral services that honor the memory of your loved one while 
                supporting you and your family with care, dignity, and respect.
              </p>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Our Services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive funeral services tailored to your family's needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {services.map((service, index) => (
                <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                      <service.icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="overflow-hidden">
                <img src={doveImage} alt="Peace and Remembrance" className="w-full h-64 object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-2xl font-heading font-semibold text-primary mb-3">
                    Cremation Services
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Respectful cremation arrangements with various memorial options to celebrate your loved one's life.
                  </p>
                  <Button asChild variant="outline">
                    <Link to="/services">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <img src={flowersImage} alt="Memorial Flowers" className="w-full h-64 object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-2xl font-heading font-semibold text-primary mb-3">
                    Floral Arrangements
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Beautiful, meaningful floral tributes to honor and remember your loved one.
                  </p>
                  <Button asChild variant="outline">
                    <Link to="/services">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                We're Here for You 24/7
              </h2>
              <p className="text-lg opacity-90 mb-8">
                Our compassionate team is available around the clock to assist you during this difficult time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <a href="tel:0708331716" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Call 0708331716
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/20">
                  <Link to="/contact">Send a Message</Link>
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

export default Index;

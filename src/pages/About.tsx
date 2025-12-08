import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Award, Users, Shield } from "lucide-react";
import directorImage from "@/assets/funeral-director.jpg";
import receptionImage from "@/assets/reception-room.jpg";
import team from "@/assets/team.jpg";
import gardenImage from "@/assets/memorial-garden.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We treat every family with empathy, understanding, and genuine care during their most difficult moments.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in funeral service, ensuring every detail is handled with professionalism.",
    },
    {
      icon: Users,
      title: "Community",
      description: "As a locally-owned funeral home, we're deeply committed to serving our community with integrity.",
    },
    {
      icon: Shield,
      title: "Trust",
      description: "Families trust us to honor their loved ones with dignity and respect, and we take that responsibility seriously.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={receptionImage}
              alt="Our Reception Area" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-deep/70" />
          </div>
          
          <div className="relative z-10 text-center text-primary-foreground px-4">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              About Us
            </h1>
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              Serving families with compassion for over 8 years
            </p>
          </div>
        </section>

        {/* Our Story with Images */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
              <div>
                <h2 className="text-4xl font-heading font-bold text-primary mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p>
                    Founded in 2018, Home Land Funeral Management was built on a foundation 
                    of compassion and dedication to serving families.
                  </p>
                  <p>
                    From a small family-owned funeral home to a trusted community pillar, 
                    we've served thousands of families with dignity and respect.
                  </p>
                  <p>
                    Every life is unique, and we create personalized memorial services 
                    that truly celebrate the life lived.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={team} 
                  alt="Our Team" 
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
                <img 
                  src={gardenImage} 
                  alt="Memorial Garden" 
                  className="w-full h-64 object-cover rounded-lg shadow-lg mt-8"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                      <value.icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-primary mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section with Image */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                <img 
                  src={team}
                  alt="Our Professional Team" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-4xl font-heading font-bold text-primary mb-6">
                  Our Team
                </h2>
                <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                  Our experienced, licensed funeral directors bring compassion, professionalism, 
                  and deep commitment to helping families.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Available 24/7 to assist you with any questions or arrangements.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;

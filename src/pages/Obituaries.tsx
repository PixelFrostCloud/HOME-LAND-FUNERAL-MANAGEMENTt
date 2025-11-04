import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Plus, Heart } from "lucide-react";
import memorialBookImage from "@/assets/memorial-book.jpg";
import candlesImage from "@/assets/memorial-candles.jpg";

const Obituaries = () => {
  // Sample obituaries - in a real app, these would come from a database
  const obituaries = [
    {
      name: "Margaret Rose Thompson",
      dates: "1945 - 2024",
      description: "Beloved mother, grandmother, and community volunteer. Margaret touched countless lives with her kindness and dedication to helping others.",
      service: "Memorial service: March 15, 2024 at 2:00 PM"
    },
    {
      name: "Robert James Anderson",
      dates: "1938 - 2024",
      description: "Devoted husband, father, and veteran. Robert served his country with honor and spent his life caring for his family and community.",
      service: "Funeral service: March 12, 2024 at 10:00 AM"
    },
    {
      name: "Eleanor Grace Williams",
      dates: "1952 - 2024",
      description: "Passionate educator and advocate for children. Eleanor dedicated 35 years to teaching and inspiring young minds.",
      service: "Celebration of Life: March 10, 2024 at 3:00 PM"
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
              src={memorialBookImage} 
              alt="Memorial Book" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 to-navy-deep/60" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Obituaries & Tributes
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 mb-8">
              Honoring the lives and memories of those who have touched our hearts. 
              Share your memories and pay tribute to loved ones.
            </p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact" className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Submit an Obituary
              </Link>
            </Button>
          </div>
        </section>

        {/* Obituaries List */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-6">
              {obituaries.map((obituary, index) => (
                <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                  <CardHeader className="border-b border-border bg-secondary/50">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-heading font-semibold text-primary">
                          {obituary.name}
                        </h3>
                        <p className="text-muted-foreground mt-1">{obituary.dates}</p>
                      </div>
                      <Heart className="h-6 w-6 text-accent" />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-foreground/80 leading-relaxed mb-4">
                      {obituary.description}
                    </p>
                    <p className="text-sm font-medium text-primary">
                      {obituary.service}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Memorial Message Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="order-2 lg:order-1">
                  <img 
                    src={candlesImage} 
                    alt="Memorial Candles" 
                    className="w-full h-[400px] object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="order-1 lg:order-2 text-center lg:text-left">
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                    Share Your Memories
                  </h2>
                  <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                    Would you like to share a memory, condolence, or tribute? We welcome your heartfelt messages 
                    and stories that celebrate the lives of those we've lost.
                  </p>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/contact">Share a Memory</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Obituaries;

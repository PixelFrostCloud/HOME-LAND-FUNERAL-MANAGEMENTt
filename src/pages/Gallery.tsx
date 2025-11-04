import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-funeral-home.jpg";
import chapelImage from "@/assets/chapel-interior.jpg";
import gardenImage from "@/assets/memorial-garden.jpg";
import casketImage from "@/assets/casket-flowers.jpg";
import candlesImage from "@/assets/memorial-candles.jpg";
import urnImage from "@/assets/cremation-urn.jpg";
import directorImage from "@/assets/funeral-director.jpg";
import sunsetImage from "@/assets/cemetery-sunset.jpg";
import receptionImage from "@/assets/reception-room.jpg";
import flowersImage from "@/assets/memorial-flowers.jpg";
import doveImage from "@/assets/dove-peace.jpg";

const Gallery = () => {
  const images = [
    { src: heroImage, alt: "Home Land Funeral Home Exterior", title: "Our Facility" },
    { src: chapelImage, alt: "Chapel Interior", title: "Chapel" },
    { src: gardenImage, alt: "Memorial Garden", title: "Memorial Garden" },
    { src: receptionImage, alt: "Reception Room", title: "Reception Area" },
    { src: casketImage, alt: "Casket with Flowers", title: "Burial Services" },
    { src: urnImage, alt: "Cremation Urn", title: "Cremation Services" },
    { src: candlesImage, alt: "Memorial Candles", title: "Memorial Tributes" },
    { src: flowersImage, alt: "Floral Arrangements", title: "Floral Tributes" },
    { src: doveImage, alt: "Peace Dove", title: "Symbol of Peace" },
    { src: sunsetImage, alt: "Cemetery at Sunset", title: "Final Resting Place" },
    { src: directorImage, alt: "Funeral Director", title: "Our Team" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero */}
        <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={chapelImage}
              alt="Gallery" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-deep/70" />
          </div>
          
          <div className="relative z-10 text-center text-primary-foreground px-4">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Our Gallery
            </h1>
            <p className="text-xl opacity-90">
              A peaceful sanctuary for honoring loved ones
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image, index) => (
                <div 
                  key={index}
                  className="group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-heading font-semibold text-primary-foreground">
                        {image.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;

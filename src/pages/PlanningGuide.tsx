import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  CheckCircle2, 
  FileText, 
  Download, 
  Phone,
  ClipboardList,
  Users,
  DollarSign,
  Calendar
} from "lucide-react";
import planningImage from "@/assets/planning-consultation.jpg";
import gardenImage from "@/assets/garden-pathway.jpg";

const PlanningGuide = () => {
  const steps = [
    {
      icon: Phone,
      title: "Contact Us Immediately",
      description: "Call our 24/7 hotline at +256708 331 716. Our compassionate team will guide you through the initial steps and answer your questions."
    },
    {
      icon: FileText,
      title: "Gather Important Documents",
      description: "Collect the deceased's birth certificate, Social Security number, military records (if applicable), and any pre-planning documents."
    },
    {
      icon: Users,
      title: "Meet with Our Team",
      description: "Schedule a consultation to discuss service options, personalization, and your family's wishes and budget."
    },
    {
      icon: Calendar,
      title: "Plan the Service",
      description: "Choose the type of service, date, time, location, and any special elements like music, readings, or speakers."
    },
    {
      icon: DollarSign,
      title: "Financial Arrangements",
      description: "Review costs, payment options, insurance benefits, and veteran's benefits if applicable."
    },
    {
      icon: CheckCircle2,
      title: "Finalize Details",
      description: "Confirm all arrangements, obituary information, floral selections, and any additional services needed."
    }
  ];

  const checklist = [
    "Death certificate copies (usually 10-15)",
    "Social Security notification",
    "Bank and financial account notifications",
    "Insurance company notifications",
    "Employer notification (if applicable)",
    "Cancel subscriptions and memberships",
    "Transfer or close utility accounts",
    "Update vehicle registration and title",
    "File life insurance claims",
    "Consult with estate attorney if needed"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={planningImage} 
              alt="Funeral Planning Consultation" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 to-navy-deep/60" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Funeral Planning Guide
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
              Step-by-step guidance to help you navigate the funeral planning process 
              with clarity and peace of mind.
            </p>
          </div>
        </section>

        {/* Planning Steps */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-12 text-center">
                Planning Steps
              </h2>
              
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <Card key={index} className="border-border">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 flex-shrink-0">
                          <step.icon className="h-6 w-6 text-accent" />
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-muted-foreground">
                              Step {index + 1}
                            </span>
                          </div>
                          <CardTitle className="text-xl font-heading text-primary mt-1">
                            {step.title}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground/80 pl-16">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Checklist */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <ClipboardList className="h-12 w-12 text-accent mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                  Important Tasks Checklist
                </h2>
                <p className="text-lg text-muted-foreground">
                  Essential tasks to complete in the weeks following a loss
                </p>
              </div>

              <Card className="border-border">
                <CardContent className="p-6 md:p-8">
                  <ul className="space-y-4">
                    {checklist.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="text-center mt-8">
                <Button size="lg" variant="outline" className="flex items-center gap-2 mx-auto">
                  <Download className="h-5 w-5" />
                  Download Printable Checklist
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Resources with Image */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-8 text-center">
                Additional Resources
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <Card className="border-border overflow-hidden">
                  <img 
                    src={gardenImage} 
                    alt="Peaceful Memorial Garden" 
                    className="w-full h-48 object-cover"
                  />
                  <CardHeader>
                    <CardTitle className="font-heading text-primary">Pre-Planning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Consider planning ahead to ease the burden on your loved ones. We offer 
                      comprehensive pre-planning services.
                    </p>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/services">Learn About Pre-Planning</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-border overflow-hidden">
                  <img 
                    src={planningImage} 
                    alt="Consultation Room" 
                    className="w-full h-48 object-cover"
                  />
                  <CardHeader>
                    <CardTitle className="font-heading text-primary">Grief Support</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      We offer resources and referrals for grief counseling and support groups 
                      to help you through this difficult time.
                    </p>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/contact">Request Support Resources</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-border overflow-hidden">
                  <img 
                    src={gardenImage} 
                    alt="Memorial Garden" 
                    className="w-full h-48 object-cover"
                  />
                  <CardHeader>
                    <CardTitle className="font-heading text-primary">Memorial Options</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Explore beautiful memorial options including gardens, plaques, and custom tributes 
                      to honor your loved one.
                    </p>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/gallery">View Gallery</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Questions? We're Here to Help
              </h2>
              <p className="text-lg opacity-90 mb-8">
                Our experienced team is available 24/7 to answer your questions and guide you through the planning process.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <a href="tel:+256708331716" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Call +256 708 331 716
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

export default PlanningGuide;

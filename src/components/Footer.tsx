import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-heading text-xl font-semibold mb-4">Home Land Funeral Management</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Providing compassionate funeral services and helping families honor their loved ones with dignity, care, and respect.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/obituaries" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Obituaries
                </Link>
              </li>
              <li>
                <Link to="/planning-guide" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Planning Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80">24/7 Support</p>
                  <a href="tel:+256784202965" className="text-primary-foreground hover:text-accent">
                    0784202965
                  </a>
                  <br />
                  <a href="tel:+256708331716" className="text-primary-foreground hover:text-accent">
                    0708331716
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:support@homelandfuneral.com" className="text-primary-foreground/80 hover:text-primary-foreground">
                  support@homelandfuneralmanagement.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <p className="text-primary-foreground/80">
                  Mulago<br />
                  Mukono, Uganda
                </p>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Hours</h4>
            <div className="flex items-start gap-2 text-sm">
              <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-primary-foreground/80">Available 24/7</p>
                <p className="text-primary-foreground/60 text-xs mt-1">
                  We're here when you need us most
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Home Land Funeral Management. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

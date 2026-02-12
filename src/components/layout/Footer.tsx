import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card">
    <div className="container-luxury py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="text-2xl font-serif font-bold text-gradient-gold mb-4">Vacations Madcap</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            We Create Joy! Your trusted partner for luxury international holidays and business travel for over 43 years.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Contact Us →
          </Link>
        </div>

        <div>
          <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider font-sans">Quick Links</h4>
          <ul className="space-y-2.5">
            {[
              { label: "Home", path: "/" },
              { label: "About Us", path: "/about" },
              { label: "Tour Packages", path: "/tour-packages" },
              { label: "Blog", path: "/blog" },
              { label: "Contact", path: "/contact" },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider font-sans">Contact Info</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />
              <span>+91 12345 67890</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" />
              <span>hello@vacationsmadcap.com</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
              <span>123 Travel Plaza, Connaught Place, New Delhi 110001, India</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider font-sans">Policies</h4>
          <ul className="space-y-2.5">
            {["Privacy Policy", "Terms & Conditions", "Refund Policy", "Cancellation Policy"].map((p) => (
              <li key={p}>
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    <div className="border-t border-border/50">
      <div className="container-luxury py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Vacations Madcap. All rights reserved.
        </p>
        <div className="flex gap-4 text-xs text-muted-foreground">
          <span>Visa</span>
          <span>Mastercard</span>
          <span>UPI</span>
          <span>PayPal</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

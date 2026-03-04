import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-foreground text-card/80">
      <div className="section-padding py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-2xl font-bold text-card mb-4">
              <span className="gold-text">Pinaki</span> Interior
            </h3>
            <p className="text-sm leading-relaxed text-card/60 mb-6">
              Crafting luxury interiors with heart & precision. Premium interior design & decor services in Nashik.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-gold-light transition-colors text-sm"
            >
              <Instagram size={18} />
              Follow on Instagram
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-card mb-5">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Portfolio", path: "/portfolio" },
                { label: "Testimonials", path: "/testimonials" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-card/60 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-card mb-5">Services</h4>
            <div className="flex flex-col gap-3">
              {[
                "Luxury Residential Interiors",
                "Modular Kitchen Design",
                "Commercial Interiors",
                "Custom Furniture",
                "Turnkey Projects",
              ].map((s) => (
                <span key={s} className="text-sm text-card/60">{s}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-card mb-5">Get in Touch</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-card/60">
                  Behind Anna Idali, Canada Corner, Nashik, Maharashtra
                </span>
              </div>
              <a href="tel:+919876543210" className="flex items-center gap-3 text-sm text-card/60 hover:text-primary transition-colors">
                <Phone size={16} className="text-primary shrink-0" />
                +91 98765 43210
              </a>
              <a href="mailto:hello@pinakiinterior.com" className="flex items-center gap-3 text-sm text-card/60 hover:text-primary transition-colors">
                <Mail size={16} className="text-primary shrink-0" />
                hello@pinakiinterior.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-card/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-card/40">
            © {new Date().getFullYear()} Pinaki Interior. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-card/40 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-card/40 hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <button
              onClick={scrollToTop}
              className="p-2 border border-card/20 rounded-sm hover:border-primary hover:text-primary transition-colors"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

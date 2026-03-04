import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sofa, ChefHat, Building2, Armchair, ClipboardCheck, Palette } from "lucide-react";
import heroImage from "@/assets/hero-interior.jpg";
import kitchenImage from "@/assets/kitchen-interior.jpg";
import bedroomImage from "@/assets/bedroom-interior.jpg";
import commercialImage from "@/assets/commercial-interior.jpg";
import customFurnitureImage from "@/assets/custom-furniture.jpg";
import livingRoomImage from "@/assets/living-room.jpg";
import ConsultationCTA from "@/components/ConsultationCTA";

const services = [
  {
    icon: Sofa, title: "Luxury Residential Interiors", image: livingRoomImage,
    desc: "Transform your home into a sanctuary of refined living. We design elegant living rooms, master suites, and bespoke cabinetry that reflect your personality while maximizing comfort and functionality.",
    features: ["Living Room Design", "Master Suite Design", "Bespoke Cabinetry", "Home Office Spaces"],
  },
  {
    icon: ChefHat, title: "High-end Modular Kitchen Design", image: kitchenImage,
    desc: "Where culinary artistry meets design excellence. Our kitchens feature premium materials, intelligent storage solutions, and exquisite finishes that make cooking a luxurious experience.",
    features: ["Modular Layouts", "Premium Countertops", "Smart Storage", "Designer Hardware"],
  },
  {
    icon: Building2, title: "Boutique Commercial Interiors", image: commercialImage,
    desc: "Create spaces that captivate customers and elevate your brand. From chic cafes to sophisticated salons and boutiques, we design commercial interiors that drive business success.",
    features: ["Café & Restaurant Design", "Salon & Spa Interiors", "Boutique Retail", "Office Spaces"],
  },
  {
    icon: Armchair, title: "Custom Furniture & Joinery", image: customFurnitureImage,
    desc: "Handcrafted furniture pieces made to measure, designed to fit your space perfectly. Our master craftsmen use traditional joinery techniques with modern aesthetics.",
    features: ["Bespoke Tables & Chairs", "Custom Wardrobes", "Artisan Woodwork", "Upholstery"],
  },
  {
    icon: ClipboardCheck, title: "Turnkey Project Management", image: heroImage,
    desc: "Sit back and relax while we handle everything from design to execution. Our turnkey solutions ensure a seamless, stress-free experience from first consultation to final handover.",
    features: ["Project Planning", "Vendor Management", "Quality Control", "Timely Delivery"],
  },
  {
    icon: Palette, title: "Interior Styling & Decor", image: bedroomImage,
    desc: "The finishing touches that transform a house into a home. Our styling expertise adds soul, character, and warmth to every room through curated art, textiles, and accessories.",
    features: ["Art Curation", "Soft Furnishings", "Lighting Design", "Accessory Styling"],
  },
];

const Services = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Pinaki Interior Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" />
        </div>
        <div className="relative section-padding pb-16 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-3 block">What We Offer</span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-card">Our Services</h1>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <div>
        {services.map((s, i) => (
          <section
            key={s.title}
            className={`section-padding section-spacing ${i % 2 === 1 ? "bg-secondary" : ""}`}
          >
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={i % 2 === 1 ? "lg:order-2" : ""}
              >
                <div className="w-12 h-12 rounded-sm gold-gradient flex items-center justify-center mb-5">
                  <s.icon size={22} className="text-primary-foreground" />
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">{s.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {s.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Link to="/portfolio" className="text-primary text-sm font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                    View Related Projects <ArrowRight size={14} />
                  </Link>
                  <Link to="/contact" className="text-foreground/60 text-sm font-semibold inline-flex items-center gap-2 hover:text-primary transition-colors">
                    Request Estimate <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={i % 2 === 1 ? "lg:order-1" : ""}
              >
                <img src={s.image} alt={s.title} className="w-full rounded-sm luxury-shadow" loading="lazy" />
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      <ConsultationCTA />
    </div>
  );
};

export default Services;

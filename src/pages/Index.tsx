import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Sofa, ChefHat, Building2, Armchair, ClipboardCheck, Palette } from "lucide-react";
import heroImage from "@/assets/hero-interior.jpg";
import kitchenImage from "@/assets/kitchen-interior.jpg";
import bedroomImage from "@/assets/bedroom-interior.jpg";
import commercialImage from "@/assets/commercial-interior.jpg";
import livingRoomImage from "@/assets/living-room.jpg";
import SectionHeading from "@/components/SectionHeading";
import ConsultationCTA from "@/components/ConsultationCTA";

const services = [
  { icon: Sofa, title: "Luxury Residential Interiors", desc: "Elegant living rooms, master suites & bespoke cabinetry designed for refined living." },
  { icon: ChefHat, title: "Modular Kitchen Design", desc: "High-end kitchens with premium materials, smart storage & exquisite finishes." },
  { icon: Building2, title: "Commercial Interiors", desc: "Boutique cafes, salons & retail spaces that captivate customers." },
  { icon: Armchair, title: "Custom Furniture & Joinery", desc: "Handcrafted furniture pieces tailored to your space and personality." },
  { icon: ClipboardCheck, title: "Turnkey Projects", desc: "End-to-end project management from concept to completion." },
  { icon: Palette, title: "Interior Styling & Decor", desc: "Curated styling that adds soul and character to every room." },
];

const projects = [
  { image: livingRoomImage, title: "The Gold Residence", category: "Living Room" },
  { image: kitchenImage, title: "Marble & Oak Kitchen", category: "Kitchen" },
  { image: bedroomImage, title: "Serene Master Suite", category: "Bedroom" },
  { image: commercialImage, title: "Artisan Café", category: "Commercial" },
];

const testimonials = [
  { name: "Rajesh Patil", role: "Homeowner, Nashik", rating: 5, text: "Pinaki Interior transformed our home beyond imagination. The attention to detail and quality of materials is unparalleled." },
  { name: "Sneha Kulkarni", role: "Café Owner", rating: 5, text: "Our café interior has become the talk of the town. Professional, creative, and delivered on time. Highly recommend!" },
  { name: "Amit & Priya Shah", role: "Villa Owners", rating: 5, text: "From concept to completion, the team was exceptional. Our villa now feels like a luxury resort. Worth every penny." },
];

const processSteps = [
  { num: "01", title: "Consult", desc: "We listen to your vision, understand your lifestyle, and assess your space." },
  { num: "02", title: "Design", desc: "Our designers create bespoke concepts with 3D visualizations and material samples." },
  { num: "03", title: "Execute", desc: "Expert craftsmen bring the design to life with precision and premium materials." },
  { num: "04", title: "Deliver", desc: "Final styling, quality checks, and a seamless handover of your dream space." },
];

const Index = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Luxury interior design by Pinaki Interior Nashik" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-foreground/30" />
        </div>
        <div className="relative section-padding w-full max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}>
            <span className="text-primary text-sm font-body font-semibold tracking-[0.25em] uppercase mb-5 block">
              Pinaki Interior — Nashik
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-card leading-[1.1] mb-6">
              Crafting Luxury Interiors with Heart & Precision
            </h1>
            <p className="text-card/70 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
              Premium Interior Design & Decor Services in Nashik. Tailored, timeless, and thoughtfully executed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="gold-gradient text-primary-foreground px-8 py-4 text-sm font-semibold tracking-wide uppercase rounded-sm hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2">
                Book a Premium Consultation
                <ArrowRight size={16} />
              </Link>
              <Link to="/portfolio" className="border border-card/30 text-card px-8 py-4 text-sm font-semibold tracking-wide uppercase rounded-sm hover:border-primary hover:text-primary transition-colors inline-flex items-center justify-center gap-2">
                View Signature Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding section-spacing">
        <SectionHeading label="What We Do" title="Signature Services" description="From concept to completion, we deliver bespoke interior design experiences that reflect your unique style and elevate your living." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card p-8 rounded-sm border border-border hover-lift group"
            >
              <div className="w-12 h-12 rounded-sm gold-gradient flex items-center justify-center mb-5">
                <s.icon size={22} className="text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.desc}</p>
              <Link to="/services" className="text-primary text-sm font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn More <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding section-spacing bg-secondary">
        <SectionHeading label="Our Work" title="Featured Projects" description="A curated showcase of our most distinguished interior design projects across Nashik." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-sm cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div>
                  <span className="text-primary text-xs font-semibold tracking-wider uppercase">{p.category}</span>
                  <h3 className="font-heading text-2xl font-bold text-card mt-1">{p.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/portfolio" className="border border-foreground/20 text-foreground px-8 py-3 text-sm font-semibold tracking-wide uppercase rounded-sm hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2">
            View All Projects <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding section-spacing">
        <SectionHeading label="How We Work" title="Our Design Process" description="A seamless four-step journey from initial consultation to the perfect handover of your dream space." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center"
            >
              <span className="gold-text font-heading text-5xl font-bold">{step.num}</span>
              <h3 className="font-heading text-xl font-semibold text-foreground mt-4 mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding section-spacing bg-foreground">
        <SectionHeading label="Client Love" title="What Our Clients Say" light />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card/5 backdrop-blur-sm border border-card/10 p-8 rounded-sm"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-card/70 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div>
                <p className="text-card font-heading font-semibold">{t.name}</p>
                <p className="text-card/40 text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
};

export default Index;

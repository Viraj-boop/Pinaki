import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import heroImage from "@/assets/bedroom-interior.jpg";
import kitchenImage from "@/assets/kitchen-interior.jpg";
import livingRoomImage from "@/assets/living-room.jpg";
import SectionHeading from "@/components/SectionHeading";
import ConsultationCTA from "@/components/ConsultationCTA";

const testimonials = [
  { name: "Rajesh Patil", role: "Homeowner, Nashik", rating: 5, text: "Pinaki Interior transformed our 3BHK into something we never imagined possible. The attention to detail in our living room and kitchen is extraordinary. Every guest compliments the design.", photo: "RP" },
  { name: "Sneha Kulkarni", role: "Café Owner, College Road", rating: 5, text: "Our café interior has become the talk of the town. The team understood our vision perfectly and delivered a space that's both Instagram-worthy and functional. Revenue went up 40% after renovation.", photo: "SK" },
  { name: "Amit & Priya Shah", role: "Villa Owners, Gangapur Road", rating: 5, text: "From concept to completion, the team was exceptional. Our villa now feels like a luxury resort. The custom furniture pieces are works of art. Truly worth every penny invested.", photo: "AS" },
  { name: "Dr. Meera Joshi", role: "Dental Clinic, Nashik", rating: 5, text: "Pinaki designed our new dental clinic with such elegance that patients feel relaxed the moment they walk in. The team delivered on time and within budget. Highly professional.", photo: "MJ" },
  { name: "Vikram Deshmukh", role: "Penthouse Owner", rating: 5, text: "The bespoke joinery work is outstanding. Every cabinet, every shelf — the craftsmanship speaks volumes. Pinaki Interior truly understands luxury at a personal level.", photo: "VD" },
  { name: "Ritu & Sanjay Agarwal", role: "Homeowners, Nashik", rating: 5, text: "We had a tight timeline for our daughter's wedding and needed the house done up beautifully. Pinaki delivered a miracle in 6 weeks. The master bedroom is our favourite space now.", photo: "RA" },
];

const caseStudies = [
  {
    title: "The Gold Residence — Complete Home Transformation",
    image: livingRoomImage,
    problem: "A dated 4BHK apartment with poor space utilization, dark interiors, and disconnected rooms that didn't reflect the client's refined taste.",
    solution: "Complete redesign with an open-plan living concept, custom gold-accent furniture, marble flooring, and intelligent lighting design that transformed the space into a modern luxury residence.",
    process: "3D visualization → Material sourcing from Italy & India → 16-week execution with weekly client updates → Professional styling & handover.",
    result: "A stunning transformation that increased the property's perceived value by 35%. Featured in a local design magazine. The client has since referred three new projects.",
  },
  {
    title: "Artisan Café — Commercial Fit-out",
    image: kitchenImage,
    problem: "A raw commercial shell that needed to be converted into a premium café that could compete with chain brands while maintaining a local, artisan identity.",
    solution: "Exposed brick feature walls, custom wooden furniture, brass accent lighting, and an open kitchen concept that creates a warm, inviting atmosphere with strong brand identity.",
    process: "Brand workshop → Concept design → Vendor coordination → 8-week build → Soft launch styling.",
    result: "40% increase in footfall after opening. Multiple awards in local dining guides. The café became a popular Instagram destination in Nashik.",
  },
];

const Testimonials = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Client Testimonials" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" />
        </div>
        <div className="relative section-padding pb-16 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-3 block">Client Love</span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-card">Testimonials & Case Studies</h1>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding section-spacing">
        <SectionHeading label="What Clients Say" title="Stories of Transformation" description="Hear from the families and businesses whose spaces we've had the privilege to transform." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card p-8 rounded-sm border border-border hover-lift"
            >
              <Quote size={28} className="text-primary/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-primary-foreground text-xs font-bold">
                  {t.photo}
                </div>
                <div>
                  <p className="text-foreground font-heading font-semibold text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding section-spacing bg-secondary">
        <SectionHeading label="Case Studies" title="Detailed Project Stories" description="Deep dives into our most transformative projects." />
        <div className="space-y-16">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-sm overflow-hidden luxury-shadow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <img src={cs.image} alt={cs.title} className="w-full h-full object-cover min-h-[300px]" loading="lazy" />
                <div className="p-8 md:p-12">
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-6">{cs.title}</h3>
                  <div className="space-y-5">
                    {[
                      { label: "The Challenge", text: cs.problem },
                      { label: "Our Solution", text: cs.solution },
                      { label: "The Process", text: cs.process },
                      { label: "The Result", text: cs.result },
                    ].map((section) => (
                      <div key={section.label}>
                        <h4 className="text-primary text-xs font-semibold tracking-wider uppercase mb-1">{section.label}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{section.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
};

export default Testimonials;

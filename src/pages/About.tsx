import { motion } from "framer-motion";
import { Award, Heart, Leaf, Target } from "lucide-react";
import heroImage from "@/assets/living-room.jpg";
import SectionHeading from "@/components/SectionHeading";
import ConsultationCTA from "@/components/ConsultationCTA";

const values = [
  { icon: Award, title: "Craftsmanship", desc: "Every detail is meticulously crafted with premium materials and expert techniques." },
  { icon: Heart, title: "Passion", desc: "We pour our heart into every project, treating each space as a canvas for living art." },
  { icon: Leaf, title: "Sustainability", desc: "Eco-conscious materials and practices that respect our environment without compromising luxury." },
  { icon: Target, title: "Precision", desc: "From measurements to finishing touches, we deliver with exacting standards." },
];

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="About Pinaki Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" />
        </div>
        <div className="relative section-padding pb-16 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-3 block">Our Story</span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-card">About Pinaki Interior</h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding section-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-3 block">Who We Are</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">A Nashik Studio Dedicated to Elevated Living</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Pinaki Interior is a boutique design studio nestled in the heart of Nashik, specializing in premium residential and boutique commercial interiors. Our work is driven by a belief that great design isn't just about aesthetics — it's about how a space makes you feel.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              From our studio behind Anna Idali at Canada Corner, we've transformed countless homes and businesses across Nashik, each project reflecting our commitment to bespoke craftsmanship and attention to materials.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We believe every space tells a story, and our role is to help you write one that is authentically yours — with materials that endure, designs that inspire, and details that delight.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="relative">
              <img src={heroImage} alt="Pinaki Interior Studio" className="w-full rounded-sm luxury-shadow" loading="lazy" />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-sm">
                <span className="font-heading text-3xl font-bold block">10+</span>
                <span className="text-sm">Years of Excellence</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding section-spacing bg-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-3 block">Our Mission</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              "Designs that elevate living — tailored, timeless, and thoughtfully executed."
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We don't follow trends — we create timeless spaces. Every project begins with deep listening and ends with a space that exceeds expectations, crafted with the finest materials and an unwavering eye for detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding section-spacing">
        <SectionHeading label="Our Values" title="What Drives Us" description="The principles that guide every design decision we make." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mx-auto mb-5">
                <v.icon size={24} className="text-primary-foreground" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
};

export default About;

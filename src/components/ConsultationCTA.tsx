import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ConsultationCTA = () => {
  return (
    <section className="section-padding section-spacing bg-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold-light blur-[100px]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative text-center max-w-3xl mx-auto"
      >
        <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-4 block">
          Start Your Journey
        </span>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-card leading-tight mb-6">
          Ready to Transform Your Space?
        </h2>
        <p className="text-card/60 text-lg mb-10 max-w-xl mx-auto">
          Book a premium consultation and let us bring your vision to life with bespoke design solutions.
        </p>
        <Link
          to="/contact"
          className="gold-gradient text-primary-foreground px-10 py-4 text-sm font-semibold tracking-wide uppercase rounded-sm hover:opacity-90 transition-opacity inline-flex items-center gap-3"
        >
          Book a Premium Consultation
          <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  );
};

export default ConsultationCTA;

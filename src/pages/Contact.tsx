import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const projectTypes = [
  "Luxury Residential Interior",
  "Modular Kitchen Design",
  "Commercial Interior",
  "Custom Furniture",
  "Turnkey Project",
  "Interior Styling",
  "Other",
];

const budgetRanges = [
  "₹3–5 Lakhs",
  "₹5–10 Lakhs",
  "₹10–20 Lakhs",
  "₹20–50 Lakhs",
  "₹50 Lakhs+",
  "Not Sure Yet",
];

const timelines = [
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "6+ months",
  "Flexible",
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thank You!",
      description: "We've received your consultation request. Our team will contact you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", projectType: "", budget: "", timeline: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-foreground section-padding pt-32 pb-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-3 block">Get in Touch</span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-card mb-4">Let's Create Something Beautiful</h1>
          <p className="text-card/60 text-lg">Share your vision with us, and we'll bring it to life with precision and elegance.</p>
        </motion.div>
      </section>

      <section className="section-padding section-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-8"
          >
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm gold-gradient flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-sm mb-1">Visit Our Studio</h3>
                    <p className="text-muted-foreground text-sm">Behind Anna Idali, Canada Corner, Nashik, Maharashtra</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm gold-gradient flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-sm mb-1">Call Us</h3>
                    <a href="tel:+919876543210" className="text-muted-foreground text-sm hover:text-primary transition-colors">+91 98765 43210</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm gold-gradient flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-sm mb-1">Email Us</h3>
                    <a href="mailto:hello@pinakiinterior.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">hello@pinakiinterior.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm gold-gradient flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-sm mb-1">Business Hours</h3>
                    <p className="text-muted-foreground text-sm">Mon–Sat: 10:00 AM – 7:00 PM</p>
                    <p className="text-muted-foreground text-sm">Sunday: By Appointment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%27m%20interested%20in%20interior%20design%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[hsl(142,70%,40%)] text-[hsl(0,0%,100%)] px-6 py-3 rounded-sm font-medium text-sm hover:opacity-90 transition-opacity w-full justify-center"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>

            {/* Map Embed */}
            <div className="rounded-sm overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.2!2d73.78!3d19.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDAwJzAwLjAiTiA3M8KwNDcnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pinaki Interior Nashik Location"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-card border border-border rounded-sm p-8 md:p-10 luxury-shadow">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Request a Consultation</h2>
              <p className="text-muted-foreground text-sm mb-8">Fill in the details below and our design team will get back to you within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-foreground text-sm font-medium mb-1.5 block">Full Name *</label>
                    <input
                      type="text" name="name" required value={formData.name} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="text-foreground text-sm font-medium mb-1.5 block">Email Address *</label>
                    <input
                      type="email" name="email" required value={formData.email} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-foreground text-sm font-medium mb-1.5 block">Phone Number *</label>
                    <input
                      type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="text-foreground text-sm font-medium mb-1.5 block">Project Type</label>
                    <select
                      name="projectType" value={formData.projectType} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-foreground text-sm font-medium mb-1.5 block">Estimated Budget</label>
                    <select
                      name="budget" value={formData.budget} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-foreground text-sm font-medium mb-1.5 block">Preferred Timeline</label>
                    <select
                      name="timeline" value={formData.timeline} onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Select timeline</option>
                      {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-foreground text-sm font-medium mb-1.5 block">Tell Us About Your Project</label>
                  <textarea
                    name="message" rows={4} value={formData.message} onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Describe your vision, requirements, or any specific ideas you have in mind..."
                  />
                </div>

                <button
                  type="submit"
                  className="gold-gradient text-primary-foreground px-8 py-3.5 text-sm font-semibold tracking-wide uppercase rounded-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2 w-full md:w-auto justify-center"
                >
                  <Send size={16} />
                  Submit Consultation Request
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

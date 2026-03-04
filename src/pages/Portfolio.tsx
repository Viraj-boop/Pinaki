import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImage from "@/assets/hero-interior.jpg";
import kitchenImage from "@/assets/kitchen-interior.jpg";
import bedroomImage from "@/assets/bedroom-interior.jpg";
import commercialImage from "@/assets/commercial-interior.jpg";
import customFurnitureImage from "@/assets/custom-furniture.jpg";
import livingRoomImage from "@/assets/living-room.jpg";
import SectionHeading from "@/components/SectionHeading";
import ConsultationCTA from "@/components/ConsultationCTA";

const categories = ["All", "Signature Projects", "Kitchens", "Bedrooms", "Commercial", "Custom Furniture"];

const portfolioItems = [
  { image: heroImage, title: "The Grand Marble Lounge", category: "Signature Projects", scope: "Full Interior Design", timeline: "4 months" },
  { image: kitchenImage, title: "Marble & Oak Kitchen", category: "Kitchens", scope: "Kitchen Design & Execution", timeline: "6 weeks" },
  { image: bedroomImage, title: "Serene Master Suite", category: "Bedrooms", scope: "Bedroom & Bath Design", timeline: "3 months" },
  { image: commercialImage, title: "Artisan Café", category: "Commercial", scope: "Full Commercial Fit-out", timeline: "2 months" },
  { image: customFurnitureImage, title: "Heirloom Cabinet Collection", category: "Custom Furniture", scope: "Custom Joinery", timeline: "8 weeks" },
  { image: livingRoomImage, title: "Gold Accent Living Room", category: "Signature Projects", scope: "Living Room Design", timeline: "3 months" },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof portfolioItems[0] | null>(null);

  const filtered = activeCategory === "All" ? portfolioItems : portfolioItems.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Pinaki Interior Portfolio" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" />
        </div>
        <div className="relative section-padding pb-16 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-primary text-sm font-body font-semibold tracking-[0.2em] uppercase mb-3 block">Our Portfolio</span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-card">Signature Projects</h1>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding section-spacing">
        <SectionHeading label="Curated Gallery" title="Explore Our Work" description="Browse through our finest projects categorized for easy discovery." />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-sm font-medium tracking-wide rounded-sm transition-all ${
                activeCategory === cat
                  ? "gold-gradient text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(p)}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-sm">
                  <div className="aspect-[4/3]">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div>
                      <span className="text-primary text-xs font-semibold tracking-wider uppercase">{p.category}</span>
                      <h3 className="font-heading text-xl font-bold text-card mt-1">{p.title}</h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card max-w-4xl w-full rounded-sm overflow-hidden luxury-shadow"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full aspect-video object-cover" />
              <div className="p-8">
                <span className="text-primary text-xs font-semibold tracking-wider uppercase">{selectedProject.category}</span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mt-2 mb-4">{selectedProject.title}</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Scope</span>
                    <p className="text-foreground font-medium">{selectedProject.scope}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Timeline</span>
                    <p className="text-foreground font-medium">{selectedProject.timeline}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="mt-6 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Close ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConsultationCTA />
    </div>
  );
};

export default Portfolio;

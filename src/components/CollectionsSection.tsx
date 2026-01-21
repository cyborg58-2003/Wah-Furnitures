import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

import bedImg from "@/assets/category-bed.jpg";
import sofaImg from "@/assets/category-sofa.jpg";
import diningImg from "@/assets/category-dining.jpg";
import dresserImg from "@/assets/category-dresser.jpg";

const collections = [
  {
    name: "Luxury Bed Sets",
    description: "Bridal & bedroom furniture",
    image: bedImg,
  },
  {
    name: "Sofa Sets",
    description: "Premium seating solutions",
    image: sofaImg,
  },
  {
    name: "Dining Tables",
    description: "Elegant dining experience",
    image: diningImg,
  },
  {
    name: "Office Furniture",
    description: "Professional workspace",
    image: dresserImg,
  },
];

const CollectionsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const whatsappMessage = encodeURIComponent("Hello! I'd like to inquire about your furniture collection.");
  const whatsappUrl = `https://wa.me/923122200072?text=${whatsappMessage}`;

  return (
    <section id="collections" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="inline-block text-xs font-semibold text-accent uppercase tracking-[0.2em] mb-4">
              Our Collections
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Explore our <span className="text-accent">furniture</span>
            </h2>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            View all products
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {collections.map((collection, index) => (
            <motion.a
              key={collection.name}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
            >
              {/* Image */}
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-wood-dark via-wood-dark/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-1">
                      {collection.name}
                    </h3>
                    <p className="text-white/60 text-sm">
                      {collection.description}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Hover border effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/50 rounded-2xl transition-colors duration-300" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;

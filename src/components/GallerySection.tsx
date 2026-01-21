import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import sofaImg from "@/assets/category-sofa.jpg";

const galleryImages = [
  { src: gallery1, alt: "Showroom Interior" },
  { src: gallery2, alt: "Premium Bedroom" },
  { src: sofaImg, alt: "Luxury Sofa Set" },
  { src: gallery3, alt: "Living Room" },
  { src: gallery5, alt: "Royal Dining Set" },
  { src: gallery6, alt: "Carved Wardrobe" },
  { src: gallery7, alt: "Bridal Bedroom" },
  { src: gallery8, alt: "Executive Office" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold text-accent uppercase tracking-[0.2em] mb-4">
            Gallery
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our showroom <span className="text-accent">&</span> work
          </h2>
          <p className="text-muted-foreground">
            Explore our craftsmanship through stunning furniture pieces
          </p>
        </motion.div>

        {/* Gallery Grid - Clean 2x4 Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary cursor-pointer"
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-white font-display text-lg font-semibold">
                  {image.alt}
                </h3>
                <div className="mt-2 w-8 h-0.5 bg-accent rounded-full" />
              </div>

              {/* Border Glow Effect */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-accent/30 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
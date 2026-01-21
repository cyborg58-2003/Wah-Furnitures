import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Paintbrush, Truck, Award } from "lucide-react";

const services = [
  {
    icon: Award,
    title: "Trusted Quality",
    description: "A reputation that matches our name in Wah Cantt.",
  },
  {
    icon: Heart,
    title: "Bridal Packages",
    description: "Complete furniture sets for weddings (Bed, Sofa, Dining).",
  },
  {
    icon: Paintbrush,
    title: "Custom Orders",
    description: "You dream it, we build it to your specifications.",
  },
  {
    icon: Truck,
    title: "Same-Day Delivery",
    description: "Quick and safe delivery to your doorstep.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Abstract background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full border border-white" />
        <div className="absolute bottom-20 right-40 w-64 h-64 rounded-full border border-white" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold text-gold uppercase tracking-[0.2em] mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Quality that speaks for itself
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                <service.icon className="w-7 h-7 text-gold group-hover:text-primary transition-colors duration-300" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-primary-foreground/60 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

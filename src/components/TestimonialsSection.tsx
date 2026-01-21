import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Local Customer",
    location: "Wah Cantt",
    rating: 5,
    text: "Beautiful and attractive high-quality furniture. Just like a house is not built every day, furniture is also a one-time investment. Choose Wah Furniture for quality.",
  },
  {
    name: "Happy Client",
    location: "Taxila",
    rating: 5,
    text: "Excellent bridal furniture package! The bed set and sofa set were exactly what we wanted. Very satisfied with the quality and service.",
  },
  {
    name: "Satisfied Buyer",
    location: "Wah Cantt",
    rating: 4,
    text: "Great selection of dining tables and bedroom furniture. Malik sahab was very helpful in customizing our order. Highly recommend!",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-6 mb-10 sm:mb-16"
        >
          <div>
            <span className="inline-block text-xs font-semibold text-accent uppercase tracking-[0.2em] mb-3 sm:mb-4">
              Testimonials
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              What our <span className="text-accent">customers</span> say
            </h2>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 bg-card px-4 sm:px-5 py-2 sm:py-3 rounded-full border border-border self-start sm:self-auto">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i < 4 ? "text-gold fill-gold" : "text-gold/50 fill-gold/50"}`} />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-foreground">4.2/5</span>
            <span className="text-xs sm:text-sm text-muted-foreground">Google</span>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-card p-5 sm:p-8 rounded-xl sm:rounded-2xl border border-border relative group hover:border-accent/30 hover:shadow-elevated transition-all duration-500"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 sm:top-6 sm:right-6 w-6 h-6 sm:w-8 sm:h-8 text-secondary" />
              
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 sm:mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-gold fill-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base line-clamp-4 sm:line-clamp-none">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="font-display font-bold text-accent">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

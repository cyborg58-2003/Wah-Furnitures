import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MessageCircle, Eye, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

import bridalBedImg from "@/assets/product-bridal-bed.jpg";
import sofaSetImg from "@/assets/product-sofa-set.jpg";
import diningTableImg from "@/assets/product-dining-table.jpg";
import dressingImg from "@/assets/product-dressing.jpg";
import officeDeskImg from "@/assets/product-office-desk.jpg";
import kingBedImg from "@/assets/product-king-bed.jpg";
import sideTableImg from "@/assets/product-side-table.jpg";
import wardrobeImg from "@/assets/product-wardrobe.jpg";

const products = [
  {
    id: 1,
    name: "Royal Bridal Bed Set",
    category: "Bedroom",
    price: "PKR 450,000",
    image: bridalBedImg,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Classic Sofa Set (7 Seater)",
    category: "Living Room",
    price: "PKR 280,000",
    image: sofaSetImg,
    badge: "Popular",
  },
  {
    id: 3,
    name: "Carved Dining Table (6 Chairs)",
    category: "Dining",
    price: "PKR 195,000",
    image: diningTableImg,
    badge: null,
  },
  {
    id: 4,
    name: "Luxury Dressing Table",
    category: "Bedroom",
    price: "PKR 85,000",
    image: dressingImg,
    badge: null,
  },
  {
    id: 5,
    name: "Executive Office Desk",
    category: "Office",
    price: "PKR 125,000",
    image: officeDeskImg,
    badge: "New",
  },
  {
    id: 6,
    name: "King Size Storage Bed",
    category: "Bedroom",
    price: "PKR 175,000",
    image: kingBedImg,
    badge: null,
  },
  {
    id: 7,
    name: "Carved Coffee Table",
    category: "Living Room",
    price: "PKR 45,000",
    image: sideTableImg,
    badge: null,
  },
  {
    id: 8,
    name: "4-Door Wardrobe with Mirror",
    category: "Bedroom",
    price: "PKR 165,000",
    image: wardrobeImg,
    badge: "Popular",
  },
];

const categories = ["All", "Bedroom", "Living Room", "Dining", "Office"];

const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const getWhatsAppUrl = (productName: string) => {
    const message = encodeURIComponent(`Hello! I'm interested in "${productName}". Please share more details and availability.`);
    return `https://wa.me/923122200072?text=${message}`;
  };

  return (
    <section id="products" className="py-16 sm:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="inline-block text-xs font-semibold text-accent uppercase tracking-[0.2em] mb-3 sm:mb-4">
            Our Products
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            Featured <span className="text-accent">Furniture</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Explore our handcrafted collection of premium solid wood furniture.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index % 4) }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className="group"
            >
              <div className="bg-card rounded-xl sm:rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all duration-500 hover:shadow-elevated">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-2 left-2 sm:top-4 sm:left-4">
                      <span className={`px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold rounded-full ${
                        product.badge === "Best Seller" 
                          ? "bg-gold text-wood-dark" 
                          : product.badge === "New"
                            ? "bg-accent text-accent-foreground"
                            : "bg-wood-dark text-cream"
                      }`}>
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Quick Actions - Hidden on mobile */}
                  <div className={`hidden sm:flex absolute top-4 right-4 flex-col gap-2 transition-all duration-300 ${
                    hoveredProduct === product.id ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                  }`}>
                    <button className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-gold hover:text-wood-dark transition-colors shadow-md">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-gold hover:text-wood-dark transition-colors shadow-md">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Overlay on Hover - Desktop only */}
                  <div className={`hidden sm:block absolute inset-0 bg-gradient-to-t from-wood-dark/90 via-wood-dark/20 to-transparent transition-opacity duration-300 ${
                    hoveredProduct === product.id ? "opacity-100" : "opacity-0"
                  }`}>
                    <div className="absolute bottom-4 left-4 right-4">
                      <Button 
                        size="sm" 
                        className="w-full bg-gold hover:bg-gold-light text-wood-dark rounded-full gap-2"
                        asChild
                      >
                        <a href={getWhatsAppUrl(product.name)} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="w-4 h-4" />
                          Inquire Now
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3 sm:p-5">
                  <span className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="font-display text-sm sm:text-lg font-semibold text-foreground mt-0.5 sm:mt-1 mb-1 sm:mb-2 line-clamp-1 group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm sm:text-lg font-bold text-accent">
                      {product.price}
                    </span>
                    <a 
                      href={getWhatsAppUrl(product.name)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="sm:hidden text-[10px] text-accent font-medium"
                    >
                      Inquire
                    </a>
                    <span className="hidden sm:inline text-xs text-muted-foreground">
                      Contact for details
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button 
            size="lg" 
            variant="outline" 
            className="rounded-full px-8 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            asChild
          >
            <a href="https://wa.me/923122200072?text=Hello! I'd like to see more products from Wah Furniture." target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" />
              View Full Catalog on WhatsApp
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;

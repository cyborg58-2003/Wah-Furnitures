import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Collections", href: "#collections" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled 
          ? "py-2" 
          : "py-4"
      }`}
    >
      {/* Background with blur */}
      <div className={`absolute inset-0 transition-all duration-700 ${
        isScrolled 
          ? "bg-background/80 backdrop-blur-2xl border-b border-border/50 shadow-soft" 
          : "bg-gradient-to-b from-black/30 to-transparent"
      }`} />
      
      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.a 
            href="#home" 
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            {/* Logo Mark */}
            <div className="relative">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 ${
                isScrolled 
                  ? "bg-gradient-to-br from-wood-dark to-wood-medium shadow-md" 
                  : "bg-white/10 backdrop-blur-md border border-white/20"
              }`}>
                <span className={`font-display text-xl font-bold ${
                  isScrolled ? "text-gold" : "text-gold"
                }`}>W</span>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gold/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            {/* Brand Text */}
            <div className="flex flex-col">
              <span className={`font-display text-xl font-bold tracking-tight transition-colors duration-500 ${
                isScrolled ? "text-foreground" : "text-white"
              }`}>
                Wah Furniture
              </span>
              <span className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${
                isScrolled ? "text-gold" : "text-gold/80"
              }`}>
                Premium Quality
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation - Pill Style */}
          <nav className={`hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full transition-all duration-500 ${
            isScrolled 
              ? "bg-secondary/80 backdrop-blur-sm" 
              : "bg-white/10 backdrop-blur-md border border-white/10"
          }`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  isScrolled 
                    ? activeLink === link.name
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground" 
                    : activeLink === link.name
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                }`}
              >
                {activeLink === link.name && (
                  <motion.div
                    layoutId="navPill"
                    className={`absolute inset-0 rounded-full ${
                      isScrolled ? "bg-background shadow-sm" : "bg-white/15"
                    }`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                variant="ghost"
                size="sm" 
                className={`rounded-full transition-all duration-300 ${
                  isScrolled 
                    ? "text-muted-foreground hover:text-foreground hover:bg-secondary" 
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
                asChild
              >
                <a href="https://maps.google.com/?q=Main+GT+Road+Wah+Cantt" target="_blank" rel="noopener noreferrer">
                  <MapPin className="w-4 h-4" />
                  <span className="hidden xl:inline ml-1">Showroom</span>
                </a>
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button 
                size="sm" 
                className={`rounded-full gap-2 shadow-lg transition-all duration-300 ${
                  isScrolled 
                    ? "bg-gradient-to-r from-gold to-gold-light text-wood-dark hover:shadow-gold/25 hover:shadow-xl" 
                    : "bg-gold hover:bg-gold-light text-wood-dark"
                }`}
                asChild
              >
                <a href="tel:03122200072">
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                  <ChevronRight className="w-3 h-3 -ml-1" />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
              isScrolled 
                ? "text-foreground bg-secondary hover:bg-secondary/80" 
                : "text-white bg-white/10 backdrop-blur-md hover:bg-white/20"
            }`}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-2xl border-b border-border shadow-elevated"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveLink(link.name);
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`text-base font-medium py-3.5 px-5 rounded-xl transition-all duration-300 flex items-center justify-between group ${
                    activeLink === link.name 
                      ? "bg-secondary text-foreground" 
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                    activeLink === link.name ? "text-gold" : "opacity-0 group-hover:opacity-50"
                  }`} />
                </motion.a>
              ))}
              
              <div className="flex flex-col gap-3 pt-5 mt-4 border-t border-border">
                <Button variant="outline" size="lg" className="rounded-xl justify-center" asChild>
                  <a href="https://maps.google.com/?q=Main+GT+Road+Wah+Cantt" target="_blank" rel="noopener noreferrer">
                    <MapPin className="w-4 h-4" />
                    Visit Showroom
                  </a>
                </Button>
                <Button 
                  size="lg" 
                  className="rounded-xl bg-gradient-to-r from-gold to-gold-light text-wood-dark hover:shadow-lg justify-center gap-2" 
                  asChild
                >
                  <a href="tel:03122200072">
                    <Phone className="w-4 h-4" />
                    Call Now
                    <ChevronRight className="w-4 h-4 -ml-1" />
                  </a>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

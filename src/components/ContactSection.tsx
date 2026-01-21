import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, MapPin, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  phone: z.string().trim().min(10, "Please enter a valid phone number").max(20, "Phone number is too long"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
});

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "0312-2200072",
    href: "tel:03122200072",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "GT Road, Wah (Opposite Barrier #2)",
    href: "https://maps.app.goo.gl/Wah-Furniture",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Open until 9:00 PM",
    href: null,
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      toast({
        title: "Validation Error",
        description: result.error.errors[0].message,
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    const whatsappMessage = encodeURIComponent(
      `Hello! My name is ${result.data.name}.\nPhone: ${result.data.phone}\n\n${result.data.message}`
    );
    const whatsappUrl = `https://wa.me/923122200072?text=${whatsappMessage}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Redirecting to WhatsApp",
      description: "Complete your inquiry on WhatsApp.",
    });

    setFormData({ name: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-xs font-semibold text-accent uppercase tracking-[0.2em] mb-4">
              Contact
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Visit our <span className="text-accent">showroom</span>
            </h2>
            <p className="text-muted-foreground mb-10 max-w-md">
              Experience our furniture collection in person. Our team is ready 
              to help you find the perfect pieces for your home.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-foreground font-medium hover:text-accent transition-colors inline-flex items-center gap-1 group"
                      >
                        {item.value}
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <div className="text-foreground font-medium">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map with Marker */}
            <div className="aspect-video rounded-2xl overflow-hidden border border-border">
              <iframe
                src="https://maps.google.com/maps?q=33.7466558,72.7709226&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Wah Furniture Showroom Location - GT Road, Opposite Barrier #2, Wah Cantt"
              />
            </div>
            
            {/* Get Directions Button */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=33.7466558,72.7709226&destination_place_id=Wah+Furniture"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 w-full py-3 px-4 bg-secondary hover:bg-secondary/80 text-foreground font-medium rounded-xl transition-colors"
            >
              <MapPin className="w-4 h-4 text-accent" />
              Get Directions to Showroom
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-card p-8 lg:p-10 rounded-2xl border border-border">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                Get in touch
              </h3>
              <p className="text-muted-foreground text-sm mb-8">
                Fill out the form and we'll connect with you on WhatsApp
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">
                    Your Name
                  </label>
                  <Input
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    maxLength={100}
                    className="h-12 rounded-xl bg-secondary border-0 focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">
                    Phone Number
                  </label>
                  <Input
                    placeholder="+92 300 1234567"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    maxLength={20}
                    className="h-12 rounded-xl bg-secondary border-0 focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell us about what you're looking for..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    required
                    maxLength={1000}
                    className="rounded-xl bg-secondary border-0 focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  variant="accent"
                  className="w-full" 
                  disabled={isSubmitting}
                >
                  <MessageCircle className="w-5 h-5" />
                  {isSubmitting ? "Opening WhatsApp..." : "Send via WhatsApp"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

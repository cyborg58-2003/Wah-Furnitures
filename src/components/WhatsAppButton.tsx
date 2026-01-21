import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const whatsappMessage = encodeURIComponent("Hello! I'm interested in Wah Furniture products.");
  const whatsappUrl = `https://wa.me/923122200072?text=${whatsappMessage}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Button */}
      <div className="w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow relative overflow-hidden">
        <MessageCircle className="w-6 h-6 text-white relative z-10" />
        
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      </div>
      
      {/* Tooltip */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="bg-foreground text-background text-xs font-medium px-3 py-2 rounded-lg whitespace-nowrap">
          Chat with us
        </div>
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;

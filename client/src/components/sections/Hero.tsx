import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/cyberpunk_technology_background.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      <div className="container relative z-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-primary text-xs md:text-sm font-mono tracking-widest uppercase">
            Registration Open for 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-black text-5xl md:text-7xl lg:text-9xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-4 drop-shadow-2xl"
        >
          HACKNOVATION
          <span className="text-primary block md:inline md:ml-4">2.0</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto"
        >
          Innovate. Create. Disrupt.
          <br />
          <span className="text-primary">GIET University, Gunupur</span> presents the ultimate 3-day continuous hackathon experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12"
        >
          <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-6 py-3 rounded-lg border border-white/10 backdrop-blur-md">
            <Calendar className="w-5 h-5 text-secondary" />
            <span className="font-mono">19-21 Feb, 2026</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-6 py-3 rounded-lg border border-white/10 backdrop-blur-md">
            <MapPin className="w-5 h-5 text-secondary" />
            <span className="font-mono">GIET University</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-background font-bold text-lg px-8 py-6 h-auto rounded-none skew-x-[-10deg] transition-transform hover:scale-105"
          >
            <span className="skew-x-[10deg] flex items-center gap-2">
              REGISTER TEAM <ArrowRight className="w-5 h-5" />
            </span>
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-white/20 hover:bg-white/10 text-white font-bold text-lg px-8 py-6 h-auto rounded-none skew-x-[-10deg] transition-transform hover:scale-105"
          >
            <span className="skew-x-[10deg]">
              VIEW GUIDELINES
            </span>
          </Button>
        </motion.div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}

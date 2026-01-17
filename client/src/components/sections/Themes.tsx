import { motion } from "framer-motion";
import { GraduationCap, HeartPulse, Bitcoin, ShieldCheck, Sprout } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const themes = [
  {
    title: "EduTech",
    icon: GraduationCap,
    description: "Revolutionizing learning through technology.",
    color: "text-blue-400",
    border: "group-hover:border-blue-500/50",
    bg: "group-hover:bg-blue-500/10"
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    description: "Digital solutions for modern medical challenges.",
    color: "text-red-400",
    border: "group-hover:border-red-500/50",
    bg: "group-hover:bg-red-500/10"
  },
  {
    title: "Blockchain",
    icon: Bitcoin,
    description: "Decentralized systems for transparency and security.",
    color: "text-yellow-400",
    border: "group-hover:border-yellow-500/50",
    bg: "group-hover:bg-yellow-500/10"
  },
  {
    title: "Cybersecurity",
    icon: ShieldCheck,
    description: "Protecting digital assets in an interconnected world.",
    color: "text-green-400",
    border: "group-hover:border-green-500/50",
    bg: "group-hover:bg-green-500/10"
  },
  {
    title: "Agritech",
    icon: Sprout,
    description: "Smart farming solutions for a sustainable future.",
    color: "text-emerald-400",
    border: "group-hover:border-emerald-500/50",
    bg: "group-hover:bg-emerald-500/10"
  },
];

export function Themes() {
  return (
    <section id="themes" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            HACKATHON <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">THEMES</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((theme, index) => (
            <motion.div
              key={theme.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`group h-full bg-card/50 backdrop-blur-sm border-white/10 transition-all duration-300 ${theme.border} hover:-translate-y-2`}>
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 transition-colors ${theme.bg}`}>
                    <theme.icon className={`w-6 h-6 ${theme.color}`} />
                  </div>
                  <CardTitle className="font-display text-xl tracking-wide">{theme.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">{theme.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />
    </section>
  );
}

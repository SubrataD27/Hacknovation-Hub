import { motion } from "framer-motion";

const sponsors = [
  { name: "Lagozon Technologies", type: "Gold Sponsor" },
  { name: "1stop", type: "Gold Sponsor" },
  { name: "GitHub", type: "Platform Partner" },
  { name: "Devfolio", type: "Platform Partner" },
  { name: "Polygon", type: "Web3 Partner" },
  { name: "EthIndia", type: "Community Partner" },
];

export function Sponsors() {
  return (
    <section id="sponsors" className="py-20 bg-background border-y border-white/5">
      <div className="container px-6 mb-12 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          OUR <span className="text-secondary">PARTNERS</span>
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex gap-12 items-center">
          {[...sponsors, ...sponsors, ...sponsors].map((sponsor, i) => (
            <div 
              key={i} 
              className="inline-flex flex-col items-center justify-center w-64 h-32 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm mx-4 hover:border-primary/50 transition-colors"
            >
              <span className="font-heading font-bold text-xl text-white mb-2">{sponsor.name}</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">{sponsor.type}</span>
            </div>
          ))}
        </div>
        
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10" />
      </div>
    </section>
  );
}

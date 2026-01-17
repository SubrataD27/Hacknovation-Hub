import { motion } from "framer-motion";
import { Clock, Users, Trophy } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-[#0B0B15]">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              IGNITING <span className="text-secondary">INNOVATION</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Hacknovation 2.0 is not just a hackathon; it's a crucible for the next generation of tech leaders. Presented by GIET University, this 3-day continuous innovation marathon invites the brightest minds to solve real-world problems.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Whether you're a coder, designer, or hardware enthusiast, this is your platform to showcase your skills, learn from industry experts, and compete for massive prizes.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: Clock, label: "36 Hours", sub: "Non-stop Coding" },
                { icon: Users, label: "500+", sub: "Participants" },
                { icon: Trophy, label: "₹10 Lakh+", sub: "Prize Pool" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="font-display font-bold text-xl text-white">{stat.label}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-2xl opacity-20" />
            <div className="relative bg-card border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
              <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-8 bg-secondary rounded-full" />
                EVENT DETAILS
              </h3>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <span className="font-mono font-bold text-primary">01</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Hardware & Software</h4>
                    <p className="text-gray-400 text-sm">Build purely digital solutions or integrate with hardware sensors and IoT.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <span className="font-mono font-bold text-primary">02</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Food & Stay Provided</h4>
                    <p className="text-gray-400 text-sm">Focus on your code. We'll take care of your meals and accommodation.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <span className="font-mono font-bold text-primary">03</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Eligibility</h4>
                    <p className="text-gray-400 text-sm">Open to all departments & branches (1st-3rd year students only).</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

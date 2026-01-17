import { motion } from "framer-motion";
import img1 from "@assets/generated_images/students_coding_hackathon_cyberpunk.png";
import img2 from "@assets/generated_images/hackathon_presentation_stage.png";
import img3 from "@assets/generated_images/hackathon_team_collaboration.png";

const images = [
  { src: img1, title: "Intense Coding", desc: "Teams working through the night." },
  { src: img2, title: "Final Pitches", desc: "Presenting to industry leaders." },
  { src: img3, title: "Collaboration", desc: "Brainstorming the next big idea." },
  { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2940&auto=format&fit=crop", title: "Networking", desc: "Connecting with peers." },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            PREVIOUS <span className="text-secondary">HIGHLIGHTS</span>
          </h2>
          <div className="h-1 w-24 bg-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-square"
            >
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.title}</h3>
                <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{img.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

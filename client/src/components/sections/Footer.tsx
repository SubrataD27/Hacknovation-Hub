import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Instagram, Linkedin, Globe, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="container px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="font-display font-bold text-2xl text-white">
                HACKNOVATION<span className="text-primary">2.0</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              The ultimate platform for student innovators to showcase their skills and solve real-world problems.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg text-white mb-6">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#about" className="hover:text-primary transition-colors">About Event</a></li>
              <li><a href="#themes" className="hover:text-primary transition-colors">Themes</a></li>
              <li><a href="#timeline" className="hover:text-primary transition-colors">Schedule</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Past Editions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>GIET University, Gunupur, Odisha, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 78040 68698 (Dr. Raghvendra Kumar)</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-primary shrink-0" />
                <span>www.giet.edu</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg text-white mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4 text-sm">Subscribe to get the latest updates about the event.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-white/5 border border-white/10 rounded px-4 py-2 w-full text-white focus:outline-none focus:border-primary transition-colors"
              />
              <button className="bg-primary text-black font-bold px-4 rounded hover:bg-primary/90 transition-colors">
                GO
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 Hacknovation 2.0. All rights reserved.</p>
          <p>Designed with ❤️ by Replit Agent</p>
        </div>
      </div>
    </footer>
  );
}

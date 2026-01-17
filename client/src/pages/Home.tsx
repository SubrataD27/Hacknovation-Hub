import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Themes } from "@/components/sections/Themes";
import { Timeline } from "@/components/sections/Timeline";
import { Sponsors } from "@/components/sections/Sponsors";
import { Gallery } from "@/components/sections/Gallery";
import { Registration } from "@/components/sections/Registration";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Themes />
      <Timeline />
      <Gallery />
      <Sponsors />
      <Registration />
      <Footer />
    </div>
  );
}

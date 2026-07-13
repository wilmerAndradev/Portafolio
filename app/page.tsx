import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Stack from "@/components/sections/Stack";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="bg-[#030712] min-h-screen text-white relative">
      <NavBar />
      <Hero />
      <Work />
      <Stack />
      <Process />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

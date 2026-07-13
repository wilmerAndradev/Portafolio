import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Stack from "@/components/sections/Stack";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import ScrollToTop from "@/components/ui/ScrollToTop";

export default function Home() {
  return (
    <main className="bg-white dark:bg-[#030712] min-h-screen text-[#040813] dark:text-white relative transition-colors duration-300">
      <NavBar />
      <Hero />
      <Work />
      <Services />
      <Stack />
      <Process />
      <About />
      <Contact />
      <ScrollToTop />
      <Footer />
    </main>
  );
}

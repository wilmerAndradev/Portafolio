import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Stack from "@/components/sections/Stack";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import ScrollToTop from "@/components/ui/ScrollToTop";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <main className="bg-white dark:bg-[#030712] min-h-screen text-[#040813] dark:text-white relative transition-colors duration-300">
      <NavBar />
      <Hero />
      <About />
      <Work />
      <Stack />
      <Services />
      <Contact />
      <WhatsAppButton />
      <ScrollToTop />
      <Footer />
    </main>
  );
}

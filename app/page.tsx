import Navbar from "@/components/NavBar";
import Hero from "@/components/sections/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <Hero />
      <Footer />
    </div>
  );
}

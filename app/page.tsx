import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trending from "@/components/Trending";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#071B11]">
      <Navbar />
      <Hero />
      <Trending />
      <Footer />
    </main>
  );
}
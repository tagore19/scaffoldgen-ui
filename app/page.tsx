import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import TerminalDemo from "@/components/TerminalDemo";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <TerminalDemo />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

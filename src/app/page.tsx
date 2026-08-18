import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import {Features} from "@/app/components/Features";
import Guide from "@/app/components/Guide";
import { Footer } from "@/app/components/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Features />
      <Guide />
      <Footer />
    </div>
  );
}

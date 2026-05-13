import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <TrustSignals />
      <Contact />
      <Footer />
    </>
  );
}

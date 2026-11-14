import { AskChat } from "@/components/AskChat";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Contact, Experience, Footer, Process, Reviews } from "@/components/Sections";
import { StackMarquee } from "@/components/StackMarquee";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <StackMarquee />
        <AskChat />
        <Work />
        <Process />
        <Experience />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

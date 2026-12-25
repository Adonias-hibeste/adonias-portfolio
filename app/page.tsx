import type { Metadata } from "next";
import { Assistant } from "@/components/Assistant";
import { ClientWork } from "@/components/ClientWork";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HowIWork } from "@/components/HowIWork";
import { Opening } from "@/components/Opening";
import { Reviews } from "@/components/Reviews";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";
import { getCaseStudies, getPhoto } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** The home page, in the order set by section 7 of the design spec. */
export default function Home() {
  // The header's Work link lands on the first work section that is present.
  const hasSelectedWork = getCaseStudies().length > 0;
  const hasPhoto = getPhoto() !== null;

  return (
    <>
      <Header />
      <main id="main">
        <Opening />
        <SelectedWork id="work" priority={!hasPhoto} />
        <ClientWork id={hasSelectedWork ? "client-work" : "work"} wide={!hasSelectedWork} />
        <Services />
        <Reviews />
        <HowIWork />
        <Experience />
        <Assistant />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

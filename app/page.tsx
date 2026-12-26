import type { Metadata } from "next";
import { About } from "@/components/About";
import { AskSite } from "@/components/AskSite";
import { ClientWork } from "@/components/ClientWork";
import { Contact } from "@/components/Contact";
import { FactsStrip } from "@/components/FactsStrip";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HowICanHelp } from "@/components/HowICanHelp";
import { Opening } from "@/components/Opening";
import { Proof } from "@/components/Proof";
import { SelectedWork } from "@/components/SelectedWork";
import { getSelectedWork } from "@/lib/work";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** The home page, in the order set by section 8 of the design spec. */
export default function Home() {
  // The header's Work link lands on the first work section that is present.
  const hasSelectedWork = getSelectedWork() !== null;

  return (
    <>
      <Header />
      <main id="main">
        <Opening />
        <FactsStrip />
        <AskSite />
        <SelectedWork id="work" />
        <ClientWork id={hasSelectedWork ? "client-work" : "work"} allWorkLink={!hasSelectedWork} />
        <HowICanHelp />
        <Proof />
        <Faq />
        <About />
        <Contact />
      </main>
      <Footer flush />
    </>
  );
}

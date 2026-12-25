import type { Metadata } from "next";
import { AskChat } from "@/components/AskChat";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Ask the assistant",
  description:
    "An AI assistant that answers questions about Adonias Hibeste's work, using only his CV and project write-ups.",
  alternates: { canonical: "/ask" },
  openGraph: { url: "/ask" },
};

const facts = [
  "It answers only from my real CV and project write-ups.",
  "It shows where each answer came from.",
  "It says so when it doesn't know, instead of guessing.",
];

/** The chat assistant, moved here from the home page. It is a working sample of an AI chatbot. */
export default function AskPage() {
  return (
    <>
      <Header />
      <main id="main" className="page pt-12 md:pt-18">
        <h1 className="page-title">Ask the assistant</h1>
        <p className="secondary measure mt-4">
          An AI assistant I built that knows my CV and projects. Ask what you&apos;d ask in a first call.
        </p>
        <ul className="rows measure mt-8">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <AskChat />
      </main>
      <Footer />
    </>
  );
}

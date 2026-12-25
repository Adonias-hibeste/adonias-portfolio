import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="page pt-12 md:pt-18">
        <h1 className="page-title">This page doesn&apos;t exist.</h1>
        <p className="secondary measure mt-4">The link may be old, or the project may have moved.</p>
        <p className="mt-6">
          <Link href="/" className="inline-block py-2">
            Back to home
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}

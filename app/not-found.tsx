import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="page pt-12 md:pt-18">
        <h1 className="page-title">This page doesn&apos;t exist.</h1>
        <p className="lead measure mt-4">The link may be old, or the project may have moved.</p>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
          <li>
            <Link href="/" className="inline-block py-2">
              Back to home
            </Link>
          </li>
          <li>
            <Link href="/work" className="inline-block py-2">
              All work
            </Link>
          </li>
        </ul>
      </main>
      <Footer />
    </>
  );
}

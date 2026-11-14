import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="glow flex min-h-[70vh] flex-col items-center justify-center gap-5 px-5 text-center">
        <span className="eyebrow">404</span>
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">This page doesn&apos;t exist.</h1>
        <p className="max-w-md text-muted">The link may be old, or the project may have moved.</p>
        <Link href="/" className="btn btn-primary inline-flex min-h-12 items-center rounded-xl px-6 font-semibold">
          Back to home
        </Link>
      </main>
    </>
  );
}

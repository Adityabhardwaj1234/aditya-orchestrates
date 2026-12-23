import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[82vh] flex-col items-center justify-center bg-void px-6 pt-[72px] text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ash">
          404 · Route Not Found
        </p>
        <h1 className="mt-4 font-display text-5xl tracking-tight text-platinum sm:text-6xl">
          Signal lost.
        </h1>
        <p className="mt-4 max-w-[40ch] text-[15px] text-titanium">
          The page you requested does not exist inside this portfolio.
        </p>
        <Link
          href="/"
          className="mt-8 border border-white/25 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-platinum transition-colors hover:border-platinum hover:bg-platinum hover:text-void"
        >
          Return to Origin
        </Link>
      </main>
      <Footer />
    </>
  );
}

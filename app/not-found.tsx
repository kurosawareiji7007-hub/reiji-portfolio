import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageBackdrop } from "@/components/PageBackdrop";
import { portfolio } from "@/data/portfolio";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col">
      <PageBackdrop />
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-2/85">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-accent px-5 py-3 text-sm font-medium text-[#081018] transition-opacity hover:opacity-90"
        >
          Back to {portfolio.name}
        </Link>
      </main>
      <Footer />
    </div>
  );
}

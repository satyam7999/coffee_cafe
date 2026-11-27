import Link from "next/link";
import { Coffee, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-espresso text-cream flex flex-col justify-between">
      <Navbar />

      <section className="flex-1 flex flex-col items-center justify-center px-6 pt-36 pb-24 text-center">
        <div className="h-16 w-16 rounded-full bg-caramel/20 border border-caramel-light/40 flex items-center justify-center mb-6">
          <Coffee className="h-8 w-8 text-caramel-light" />
        </div>
        <span className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-3">
          404 • Page Not Found
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight mb-4">
          THIS CUP IS EMPTY
        </h1>
        <p className="text-base text-beigeSoft/80 max-w-md font-light leading-relaxed mb-8">
          The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back to a fresh roast.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="px-7 py-3.5 rounded-full bg-gradient-to-r from-caramel to-amberWarm hover:brightness-110 text-cream text-xs font-bold tracking-widest uppercase flex items-center gap-2 shadow-lg transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BACK TO HOME</span>
          </Link>
          <Link
            href="/menu"
            className="px-7 py-3.5 rounded-full bg-coffee-medium/40 hover:bg-coffee-medium/80 border border-beigeSoft/30 text-cream text-xs font-mono tracking-widest uppercase transition-colors"
          >
            EXPLORE MENU
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

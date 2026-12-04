import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Tsooka | Non-alcoholic aperitif",
  description:
    "Tsooka is a non-alcoholic aperitif made for long evenings and good company.",
};

export default function Home() {
  return (
    <div className="relative h-svh overflow-hidden bg-[#CF100A] text-white">
      {/* Illustration: whole image centered on mobile, full-screen background on desktop */}
      <header className="absolute inset-0 flex items-center justify-center md:block">
        <h1 className="sr-only">Tsooka, a non-alcoholic aperitif</h1>
        <div className="relative aspect-[1600/893] max-h-full w-full md:aspect-auto md:h-full">
          <Image
            src="/images/tsooka-hero.png"
            alt="Friends sharing drinks, cards and dancing at a garden party at dusk"
            fill
            priority
            sizes="100vw"
            className="object-contain object-center md:object-cover md:object-bottom"
          />
        </div>
      </header>

      {/* One line of text at the bottom, on every screen size */}
      <footer className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-5 pb-6 pt-16 md:bg-gradient-to-t md:from-black/60 md:to-transparent">
        <Link
          href="/contact"
          aria-label="Contact us"
          className="text-lg text-white underline underline-offset-4 transition hover:text-[#ffe14d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Contact
        </Link>
      </footer>
    </div>
  );
}

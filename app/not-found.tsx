import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

export const metadata = {
  title: "Page not found | Tsooka",
  description: "The page you're looking for isn't here.",
};

export default function NotFound() {
  return (
    <main
      className={`${display.className} flex min-h-screen flex-col bg-[#0b0be0] text-white`}
    >
      {/* Message — sits on the same blue as the sky in the illustration */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-16 text-center md:pt-12">
        <p className="text-[clamp(6rem,22vw,15rem)] font-extrabold leading-none tracking-tight text-[#ffe14d]">
          404
        </p>
        <h1 className="mt-2 text-3xl font-semibold md:text-5xl">
          This page isn&apos;t on the menu
        </h1>
        <p className="mt-4 max-w-md text-base text-white/80 md:text-lg">
          The link may be broken or the page may have moved. Head back to Tsooka
          and pour something else.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-[#ff4fd8] px-8 py-3 text-base font-semibold text-[#0b0be0] transition hover:bg-[#ffe14d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          Back to home
        </Link>
      </section>

      {/* Illustration — top edge fades into the page background */}
      <div
        className="relative aspect-[1600/893] w-full min-h-[260px]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 22%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%)",
        }}
      >
        <Image
          src="/images/tsooka-hero.png"
          alt="Friends sharing drinks, cards and dancing at a garden party at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>
    </main>
  );
}

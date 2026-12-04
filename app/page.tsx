import Image from "next/image";
import { Bricolage_Grotesque } from "next/font/google";
import ContactForm from "@/components/ContactForm";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

export const metadata = {
  title: "Tsooka | Non-alcoholic aperitif",
  description:
    "Tsooka is a non-alcoholic aperitif made for long evenings and good company.",
};

export default function Home() {
  return (
    <div className={`${display.className} bg-[#0b0be0] text-white`}>
      {/* Hero: the illustration fills the first screen */}
      <header className="relative h-svh min-h-[560px] w-full overflow-hidden">
        <Image
          src="/images/tsooka-hero.png"
          alt="Friends sharing drinks, cards and dancing at a garden party at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />

        <div className="relative z-10 flex flex-col items-center px-6 pt-14 text-center sm:pt-20">
          <h1 className="text-[clamp(3.5rem,14vw,9rem)] font-extrabold leading-none tracking-tight text-[#ffe14d]">
            Tsooka
          </h1>
          <p className="mt-3 text-lg font-semibold text-white sm:text-2xl">
            The non-alcoholic aperitif
          </p>
          <a
            href="#contact"
            className="mt-6 rounded-full bg-[#ff4fd8] px-7 py-3 font-semibold text-[#0b0be0] transition hover:bg-[#ffe14d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            Get in touch
          </a>
        </div>
      </header>

      {/* Footer: contact form */}
      <footer id="contact" className="scroll-mt-4 px-5 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-4xl font-extrabold sm:text-5xl">Contact us</h2>
            <p className="mt-4 max-w-md text-white/80">
              Questions, orders for your venue, events or press. Send us a
              message and we&apos;ll reply within two working days.
            </p>
            <p className="mt-6">
              Or email us at{" "}
              <a
                href="mailto:team@tsooka.com"
                className="font-semibold text-[#ffe14d] underline underline-offset-4"
              >
                team@tsooka.com
              </a>
            </p>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/5 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>

        <p className="mx-auto mt-16 max-w-6xl border-t border-white/20 pt-6 text-sm text-white/70">
          &copy; Tsooka. Non-alcoholic aperitif.
        </p>
      </footer>
    </div>
  );
}

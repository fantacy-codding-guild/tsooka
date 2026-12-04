import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Tsooka | Non-alcoholic aperitif",
  description:
    "Tsooka is a non-alcoholic aperitif made for long evenings and good company.",
};

export default function Home() {
  return (
    <div className="bg-[#0b0be0] text-white">
      {/* Hero: the illustration only */}
      <header className="relative bg-[#0b0be0] md:h-svh md:min-h-[560px] md:overflow-hidden">
        <h1 className="sr-only">Tsooka, a non-alcoholic aperitif</h1>
        <div className="relative aspect-[1600/893] w-full [mask-image:linear-gradient(to_bottom,transparent,black_12%)] md:absolute md:inset-0 md:aspect-auto md:[mask-image:none]">
          <Image
            src="/images/tsooka-hero.png"
            alt="Friends sharing drinks, cards and dancing at a garden party at dusk"
            fill
            priority
            sizes="100vw"
            className="object-contain object-bottom md:object-cover"
          />
        </div>
      </header>

      {/* Footer: contact form only */}
      <footer id="contact" className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-xl">
          <ContactForm />
        </div>
      </footer>
    </div>
  );
}

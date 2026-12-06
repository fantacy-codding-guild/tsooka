import { getImageProps } from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Tsooka | Desire begins",
  description: "Tsooka is a non-alcoholic aperitif. Desire begins.",
};

const alt =
  "Tsooka, desire begins. Friends raising a glass on a garden terrace at night";

export default function Home() {
  // Two different images: a landscape one for desktop, a portrait one for mobile.
  // The browser downloads only the one it needs.
  const common = { alt, fill: true, sizes: "100vw", priority: true };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: "/images/tsooka-desktop.jpg" });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: "/images/tsooka-mobile.jpg" });

  return (
    <div className="relative h-svh overflow-hidden bg-[#02169b] bg-[linear-gradient(to_bottom,#02169b_50%,#011168_50%)] text-white md:bg-none">
      <h1 className="sr-only">Tsooka, desire begins</h1>

      {/* Mobile: whole portrait image, centered. Desktop: landscape image fills the screen */}
      <picture className="absolute inset-0 block">
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
        <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
        <img
          {...imgProps}
          className="object-contain object-center md:object-cover"
        />
      </picture>

      {/* One line of text at the bottom, on every screen size */}
      <footer className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-5 pb-6 pt-16 md:bg-gradient-to-t md:from-black/60 md:to-transparent">
        <Link
          href="/contact"
          aria-label="Contact us"
          className="text-lg text-white underline underline-offset-4 transition hover:text-[#ffcc00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Contact
        </Link>
      </footer>
    </div>
  );
}

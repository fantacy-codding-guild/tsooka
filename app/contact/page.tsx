import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Tsooka",
  description: "Get in touch with the Tsooka team.",
};

export default function ContactPage() {
  return (
    <main className="min-h-svh bg-[#CF100A] px-5 py-10 text-white">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="inline-block text-sm font-semibold underline underline-offset-4 hover:text-[#ffe14d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Back to home
        </Link>

        <h1 className="mb-8 mt-6 text-4xl font-extrabold sm:text-5xl">
          Contact us
        </h1>

        <ContactForm />
      </div>
    </main>
  );
}

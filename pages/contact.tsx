import Head from "next/head";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Us | AGENTS.md</title>
      </Head>
      <main className="mx-auto max-w-3xl space-y-4 px-6 py-12">
        <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          For information about the AGENTS.md project and its stewardship, visit
          the <a href="https://aaif.io" className="underline">Agentic AI Foundation</a>.
        </p>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          For website terms, trademark policy, and other project policies, visit{" "}
          <a href="https://lfprojects.org" className="underline">LF Projects</a>.
        </p>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          For common questions about writing or updating an AGENTS.md file, see
          the <Link href="/#faq" className="underline">FAQ</Link>.
        </p>
      </main>
      <Footer />
    </>
  );
}

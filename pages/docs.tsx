import Head from "next/head";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function DocsPage() {
  return (
    <>
      <Head>
        <title>Docs | AGENTS.md</title>
      </Head>
      <main className="mx-auto max-w-3xl space-y-4 px-6 py-12">
        <h1 className="text-4xl font-bold tracking-tight">Docs</h1>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Create an <code>AGENTS.md</code> file at the root of your repository.
          Use Markdown headings so coding agents can find the instructions they need.
        </p>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Start with a short project overview. Include the commands for setup,
          builds, and tests, along with any conventions contributors should follow.
        </p>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Browse the <Link href="/#examples" className="underline">examples</Link>{" "}
          for a starting point and the <Link href="/#faq" className="underline">FAQ</Link>{" "}
          for common setup questions.
        </p>
      </main>
      <Footer />
    </>
  );
}

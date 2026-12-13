import Head from "next/head";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About | AGENTS.md</title>
      </Head>
      <main className="mx-auto max-w-3xl space-y-4 px-6 py-12">
        <h1 className="text-4xl font-bold tracking-tight">About</h1>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          AGENTS.md is an open format for giving coding agents the instructions
          they need to work in a repository.
        </p>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          The format grew out of collaboration among teams building coding
          agents, including OpenAI Codex, Amp, Jules, Cursor, and Factory.
        </p>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          The <a href="https://aaif.io" className="underline">Agentic AI Foundation</a>{" "}
          stewards AGENTS.md under the Linux Foundation.
        </p>
      </main>
      <Footer />
    </>
  );
}

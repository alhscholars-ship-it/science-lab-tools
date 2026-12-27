import Link from "next/link";

type ToolLink = {
  href: string;
  title: string;
  note: string;
};

type Props = {
  classLevel: "9" | "10" | "11";
  summary: string;
  topics: string[];
  tools: ToolLink[];
};

export default function PhysicsClassHub({ classLevel, summary, topics, tools }: Props) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:underline">Home</Link> /{" "}
        <Link href="/physics-calculators" className="hover:underline">Physics Calculators</Link> /{" "}
        <span className="text-slate-900 dark:text-white">Class {classLevel}</span>
      </nav>

      <header className="mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Class {classLevel} Physics Calculators, Formulas &amp; Lab Guide
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">{summary}</p>
      </header>

      <section className="mb-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Core Syllabus &amp; Lab Focus</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-medium text-indigo-900 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{tool.title}</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{tool.note}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}

import experience from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold">Experience</h2>
      <ol className="mt-8 relative border-s border-zinc-800">
        {experience.map((e, idx) => (
          <li key={idx} className="mb-10 ms-6">
            <span className="absolute -start-3 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 ring-8 ring-zinc-950" />
            <h3 className="text-lg font-semibold">{e.role} · <span className="text-emerald-400">{e.company}</span></h3>
            <p className="text-sm text-zinc-400">{e.period}</p>
            <p className="mt-2 text-zinc-300">{e.summary}</p>
            <ul className="mt-3 list-disc ps-5 text-sm text-zinc-300">
              {e.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
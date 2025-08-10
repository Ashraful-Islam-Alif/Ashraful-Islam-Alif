const tech = [
  { name: "MongoDB" },
  { name: "Express" },
  { name: "React" },
  { name: "Node.js" },
  { name: "TypeScript" },
  { name: "Tailwind CSS" },
  { name: "Next.js" },
  { name: "Vite" },
  { name: "Docker" },
  { name: "Jest" },
];

export default function TechStack() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-xl font-semibold text-zinc-200">Tech I use</h2>
      <div className="mt-5 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item.name}
            className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-300"
          >
            {item.name}
          </span>
        ))}
      </div>
    </section>
  );
}
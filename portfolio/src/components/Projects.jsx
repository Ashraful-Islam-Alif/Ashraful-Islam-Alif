import projects from "../data/projects";
import { Github } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl md:text-3xl font-bold">Featured Projects</h2>
        <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-sm text-zinc-300 hover:text-white inline-flex items-center gap-2">
          <Github className="h-4 w-4" />
          View all
        </a>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="group rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 transition overflow-hidden">
            <div className="aspect-video w-full bg-gradient-to-br from-emerald-600/20 to-emerald-400/10" />
            <div className="p-4">
              <h3 className="text-lg font-semibold group-hover:text-emerald-400 transition">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-300">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-md bg-zinc-800/70 px-2 py-1 text-xs text-zinc-300">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="text-sm text-emerald-400 hover:underline">Live Demo</a>
                )}
                {p.source && (
                  <a href={p.source} target="_blank" rel="noreferrer" className="text-sm text-zinc-300 hover:underline">Source</a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
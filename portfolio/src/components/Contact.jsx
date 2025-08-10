import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold">Let’s work together</h2>
        <p className="mt-3 max-w-2xl text-zinc-300">Have a project in mind or want to collaborate? I’m open to freelance and full-time opportunities.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="mailto:you@example.com" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 font-medium text-zinc-900 hover:bg-emerald-400 transition">
            <Mail className="h-4 w-4" /> Email me
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 font-medium text-white hover:bg-zinc-800 transition">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 font-medium text-white hover:bg-zinc-800 transition">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
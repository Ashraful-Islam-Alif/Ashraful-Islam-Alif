import { Github, Linkedin, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/50 border-b border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#home" className="text-lg font-semibold tracking-tight">
          <span className="text-zinc-100">Your</span>
          <span className="text-emerald-400">Name</span>
        </a>
        <nav className="hidden md:flex gap-6 text-sm text-zinc-300">
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#experience" className="hover:text-white transition">Experience</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a aria-label="GitHub" href="https://github.com/" target="_blank" rel="noreferrer" className="p-2 rounded-md hover:bg-zinc-800 transition">
            <Github className="h-5 w-5" />
          </a>
          <a aria-label="LinkedIn" href="https://linkedin.com/" target="_blank" rel="noreferrer" className="p-2 rounded-md hover:bg-zinc-800 transition">
            <Linkedin className="h-5 w-5" />
          </a>
          <a aria-label="Email" href="mailto:you@example.com" className="p-2 rounded-md hover:bg-zinc-800 transition">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
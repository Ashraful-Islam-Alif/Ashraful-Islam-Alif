import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_-10%,rgba(16,185,129,0.2),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300 text-xs md:text-sm"
        >
          MERN Stack Developer
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight"
        >
          <span className="bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">Build fast, scalable, modern web apps</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-5 max-w-2xl text-zinc-300"
        >
          Specialized in React, Node.js, Express, and MongoDB. I turn ideas into production-grade products with clean code and great DX.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a href="#projects" className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2.5 font-medium text-zinc-900 hover:bg-emerald-400 transition">
            View Projects
          </a>
          <a href="#contact" className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 font-medium text-white hover:bg-zinc-800 transition">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}
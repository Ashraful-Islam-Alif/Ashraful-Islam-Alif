export default function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-zinc-400">
        © {new Date().getFullYear()} Your Name. All rights reserved.
      </div>
    </footer>
  );
}
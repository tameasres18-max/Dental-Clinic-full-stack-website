import { FaArrowUp } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-shell flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Tamirat Birhanu. Built with React, Node.js, Express, and Tailwind CSS.
        </p>
        <a href="#home" className="inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-300 transition hover:text-white">
          Back to top <FaArrowUp className="text-xs" />
        </a>
      </div>
    </footer>
  );
}

import { FiMenu } from "react-icons/fi";
import { navLinks } from "../data/siteData.js";

export default function Navbar({ activeSection, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0a0b14]/70 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white transition hover:bg-white/10"
            aria-label="Open menu"
          >
            <FiMenu />
          </button>
          <span className="font-display text-lg font-semibold text-white">Tamirat Birhanu</span>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.label}
                href={item.href}
                className={`pill-link ${isActive ? "bg-white/10 text-white" : ""}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a href="#contact" className="gradient-button text-sm">
          Let's Talk
        </a>
      </div>
    </header>
  );
}

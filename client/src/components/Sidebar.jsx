import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaDownload,
  FaLocationArrow,
} from "react-icons/fa6";
import { FiX } from "react-icons/fi";
import { navLinks } from "../data/siteData.js";

const linkIconMap = {
  Home: "⌂",
  About: "◌",
  Services: "◈",
  Portfolio: "▣",
  "My Projects": "⚡",
  Blog: "✎",
  Contact: "✦",
};

export default function Sidebar({ activeSection, isOpen, onClose }) {
  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[280px] border-r border-white/10 bg-[#070913]/95 px-5 py-6 backdrop-blur-xl transition-transform duration-300 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between md:justify-start">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-violet to-accent-pink text-lg font-black text-white shadow-glow">
                T
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">Tamirat Birhanu</p>
                <p className="text-sm text-slate-400">Full Stack Developer</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 md:hidden"
              aria-label="Close menu"
            >
              <FiX className="text-lg" />
            </button>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-4">
            <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300/80">Available for freelance projects</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Open to product builds, performance work, and polished full stack experiences.
            </p>
            <a href="#contact" className="gradient-button mt-4 w-full">
              Hire Me
            </a>
          </div>

          <nav className="mt-8 space-y-2">
            {navLinks.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${
                    isActive
                      ? "bg-gradient-to-r from-accent-violet/30 to-accent-pink/30 text-white shadow-glow"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3 font-medium">
                    <span className="text-lg text-fuchsia-300">{linkIconMap[item.label]}</span>
                    {item.label}
                  </span>
                  <FaLocationArrow className="text-xs text-white/40" />
                </a>
              );
            })}
          </nav>

          <div className="mt-8 flex gap-3">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-fuchsia-400/40 hover:text-white"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-fuchsia-400/40 hover:text-white"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-fuchsia-400/40 hover:text-white"
            >
              <FaXTwitter />
            </a>
          </div>

          <a
            href="/assets/Tamirat Birhanu.pdf"
            download="Tamirat-Birhanu-Resume.pdf"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10"
          >
            <FaDownload className="text-fuchsia-300" />
            Download CV / Resume
          </a>

          <div className="mt-auto pt-8">
            <svg viewBox="0 0 280 90" className="h-24 w-full text-white/10" fill="none" aria-hidden="true">
              <path
                d="M0 58C18 48 36 48 54 58C72 68 90 68 108 58C126 48 144 48 162 58C180 68 198 68 216 58C234 48 252 48 270 58C275 61 278 63 280 65"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M0 74C18 64 36 64 54 74C72 84 90 84 108 74C126 64 144 64 162 74C180 84 198 84 216 74C234 64 252 64 270 74C275 77 278 79 280 81"
                stroke="url(#waveGradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="waveGradient" x1="0" x2="280" y1="0" y2="0">
                  <stop stopColor="#8b5cf6" />
                  <stop offset="1" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </aside>

      {isOpen ? <button type="button" className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={onClose} aria-label="Close overlay" /> : null}
    </>
  );
}

import { FaPlay, FaTelegram, FaAws } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import { SiDocker, SiMongodb, SiNodedotjs, SiReact } from "react-icons/si";
import { heroTechStack } from "../data/siteData.js";

// Link to CV file in dist/assets folder
const CV = "/assets/Tamirat Birhanu.pdf";

const techIcons = {
  react: SiReact,
  node: SiNodedotjs,
  mongodb: SiMongodb,
  aws: FaAws,
  docker: SiDocker,
};

export default function Hero() {
  return (
    <section id="home" data-section="home" className="relative overflow-hidden py-16 lg:py-24">
      <div className="absolute -left-10 top-8 h-56 w-56 rounded-full bg-accent-violet/20 blur-3xl" />
      <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-accent-pink/20 blur-3xl" />

      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-4 py-2 text-sm font-semibold text-fuchsia-200">
            Hello, I'm
            
          </p>
          
          <h1 className="font-display max-w-4xl text-5xl font-bold tracking-tight text-white sm:text-6xl xl:text-7xl">
            Tamirat Birhanu  <span className="gradient-text">Mekete</span>
          </h1>
          <p className="mt-6 max-w-2xl text-2xl font-semibold text-slate-200 sm:text-3xl">
            I build <span className="text-white">scalable web applications</span> that feel fast and premium.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Full stack developer focused on React, Node.js, and product-minded execution. I shape interfaces,
            architect APIs, and ship dependable systems that help teams move faster.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#portfolio" className="gradient-button">
              View My Work
            </a>
          </div>

          <div className="flex space-x-4 mt-4">
            <a href={CV} download="Tamirat-Birhanu-CV.pdf" className="px-4 py-2 bg-[#00f6ff] text-white rounded-full hover-lift transition-all">Download CV</a>
            <a href="#contact" className="px-4 py-2 bg-[#9d4edd] text-white rounded-full hover-lift transition-all">Hire Me</a>
            <a href="https://t.me/tameasres" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f6ff] transition-all text-2xl"><FaTelegram /></a>
            <a href="mailto:tameasres18@gmail.com" className="hover:text-[#00f6ff] transition-all text-2xl"><FaEnvelope /></a>
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Trusted by companies worldwide</p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-5">
              {heroTechStack.map((item) => {
                const Icon = techIcons[item.icon];
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200"
                  >
                    <Icon className="text-lg text-fuchsia-300" />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative h-[420px] w-[420px] max-w-full">
            {/* Background gradient and borders */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(139,92,246,0.35),rgba(236,72,153,0.14)_38%,rgba(255,255,255,0.02)_70%)] p-4 shadow-2xl shadow-fuchsia-900/30">
              <div className="absolute inset-0 animate-drift rounded-full border border-white/10" />
              <div className="absolute inset-6 rounded-full border border-dashed border-fuchsia-400/30" />
            </div>

            {/* Photo */}
            <div className="absolute inset-4 rounded-full overflow-hidden">
              <img
                src="/image.png"
                alt="Profile photo"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Experience Badge - Left Side */}
            <div className="absolute -left-4 top-16 rounded-2xl border border-white/20 bg-black/70 px-5 py-3 backdrop-blur-xl animate-floaty shadow-lg">
              <p className="text-xs uppercase tracking-[0.1em] text-slate-300">Experience</p>
              <p className="mt-1 text-xl font-bold text-white">1+ Year</p>
            </div>

            {/* Availability Badge - Right Side */}
            <div className="absolute -right-4 top-32 rounded-2xl border border-emerald-400/30 bg-black/70 px-5 py-3 backdrop-blur-xl animate-floaty [animation-delay:0.5s] shadow-lg">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-300">Availability</p>
              <p className="mt-1 text-lg font-bold text-emerald-400">Available</p>
            </div>
             
          </div>
        </div>
      </div>
    </section>
  );
}

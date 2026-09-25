import { FaArrowRight, FaCode, FaCloud, FaDatabase, FaLayerGroup } from "react-icons/fa6";
import SectionHeading from "./SectionHeading.jsx";
import { services } from "../data/siteData.js";

const iconMap = [FaCode, FaLayerGroup, FaDatabase, FaCloud];

export default function Services() {
  return (
    <section id="services" data-section="services" className="py-16 lg:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="What I Do"
          title="Practical full stack delivery across product, API, and infrastructure work."
          description="I focus on shipping dependable interfaces and backend systems that are easy to maintain, extend, and scale."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = iconMap[index];

            return (
              <article
                key={service.title}
                className="glass-card group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/20"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-violet to-accent-pink text-white shadow-glow transition group-hover:scale-105">
                  <Icon />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-300 transition group-hover:text-white">
                  Learn More <FaArrowRight className="text-xs" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

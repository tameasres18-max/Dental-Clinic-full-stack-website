import { useState } from "react";
import { FaArrowRight, FaPlus } from "react-icons/fa6";
import SectionHeading from "./SectionHeading.jsx";
import AddProject from "./AddProject.jsx";
import { projects as initialProjects } from "../data/siteData.js";

export default function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddProject = (newProject) => {
    setProjects([...projects, newProject]);
    setShowAddForm(false);
  };

  return (
    <section id="portfolio" data-section="portfolio" className="py-16 lg:py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected work with a strong focus on clean execution and visual clarity."
            description="A small set of products and systems that show how I approach UX, architecture, and shipping."
          />
          <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-300 transition hover:text-white">
            View All Projects <FaArrowRight className="text-xs" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <article key={project.title} className="glass-card overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1">
              <img src={project.image} alt={project.title} className="h-44 w-full object-cover" />
              <div className="p-6">
                <span className="inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                  {project.tag}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

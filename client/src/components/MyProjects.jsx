import { useState } from "react";
import { FaPlus, FaGithub, FaExternalLinkAlt, FaEdit, FaTrash } from "react-icons/fa";
import AddProject from "./AddProject.jsx";
import { projects as initialProjects } from "../data/siteData.js";

export default function MyProjects() {
  const [projects, setProjects] = useState(initialProjects);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddProject = (newProject) => {
    setProjects([...projects, newProject]);
    setShowAddForm(false);
  };

  const handleDeleteProject = (index) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter((_, i) => i !== index));
    }
  };

  return (
    <section id="my-projects" data-section="my-projects" className="py-16 lg:py-24">
      <div className="section-shell">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300">My Projects</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-white">
              Manage Your Portfolio
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Add, edit, and showcase your best work. Click the button to add a new project to your portfolio.
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-violet to-accent-pink px-6 py-3 font-semibold text-white transition hover:shadow-glow"
          >
            <FaPlus />
            Add New Project
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={index}
              className="glass-card group relative overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b14] via-transparent to-transparent opacity-60" />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <span className="inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                  {project.tag}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {project.subtitle}
                </p>

                {/* Technologies */}
                {project.technologies && (
                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500">Technologies</p>
                    <p className="mt-1 text-sm text-slate-400">{project.technologies}</p>
                  </div>
                )}

                {/* Links */}
                <div className="mt-4 flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-fuchsia-400/40 hover:text-white"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-fuchsia-400/40 hover:text-white"
                    >
                      <FaGithub />
                      Code
                    </a>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2 border-t border-white/10 pt-4">
                  <button
                    onClick={() => handleDeleteProject(index)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-rose-400/20 bg-rose-400/10 px-4 py-2 text-sm font-semibold text-rose-300 transition hover:border-rose-400/40 hover:bg-rose-400/20"
                  >
                    <FaTrash className="text-xs" />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Empty State */}
          {projects.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-white/20 bg-white/5 p-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-fuchsia-400/10">
                <FaPlus className="text-2xl text-fuchsia-300" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                No projects yet
              </h3>
              <p className="mt-2 text-slate-400">
                Click the "Add New Project" button to showcase your work
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Project Modal */}
      {showAddForm && (
        <AddProject
          onAddProject={handleAddProject}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </section>
  );
}

import { useState } from "react";
import { FaPlus, FaTimes, FaImage } from "react-icons/fa";

export default function AddProject({ onAddProject, onClose }) {
  const [formData, setFormData] = useState({
    tag: "",
    title: "",
    subtitle: "",
    image: "",
    description: "",
    technologies: "",
    liveUrl: "",
    githubUrl: "",
  });

  const [imagePreview, setImagePreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      image: value,
    }));
    setImagePreview(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddProject(formData);
    // Reset form
    setFormData({
      tag: "",
      title: "",
      subtitle: "",
      image: "",
      description: "",
      technologies: "",
      liveUrl: "",
      githubUrl: "",
    });
    setImagePreview("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#0a0b14] p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/5 p-2 text-white transition hover:bg-white/10"
          aria-label="Close"
        >
          <FaTimes />
        </button>

        {/* Header */}
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold text-white">Add New Project</h2>
          <p className="mt-2 text-slate-400">Fill in the details to showcase your work</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Tag */}
          <div>
            <label htmlFor="tag" className="mb-2 block text-sm font-semibold text-slate-300">
              Project Category/Tag
            </label>
            <input
              type="text"
              id="tag"
              name="tag"
              value={formData.tag}
              onChange={handleChange}
              placeholder="e.g., Full Stack App, REST API, SaaS Platform"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
              required
            />
          </div>

          {/* Project Title */}
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-semibold text-slate-300">
              Project Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., E-commerce Dashboard, Social Media App"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
              required
            />
          </div>

          {/* Project Subtitle */}
          <div>
            <label htmlFor="subtitle" className="mb-2 block text-sm font-semibold text-slate-300">
              Short Description
            </label>
            <input
              type="text"
              id="subtitle"
              name="subtitle"
              value={formData.subtitle}
              onChange={handleChange}
              placeholder="Brief one-line description of your project"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
              required
            />
          </div>

          {/* Full Description */}
          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-semibold text-slate-300">
              Full Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Detailed description of the project, challenges solved, and impact"
              rows="4"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
            />
          </div>

          {/* Technologies Used */}
          <div>
            <label htmlFor="technologies" className="mb-2 block text-sm font-semibold text-slate-300">
              Technologies Used (Optional)
            </label>
            <input
              type="text"
              id="technologies"
              name="technologies"
              value={formData.technologies}
              onChange={handleChange}
              placeholder="e.g., React, Node.js, MongoDB, Tailwind CSS"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
            />
          </div>

          {/* Project Image URL */}
          <div>
            <label htmlFor="image" className="mb-2 block text-sm font-semibold text-slate-300">
              Project Image URL
            </label>
            <input
              type="text"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleImageChange}
              placeholder="e.g., /project-image.jpg or https://example.com/image.png"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
              required
            />
            {imagePreview && (
              <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-2">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-32 w-full rounded-xl object-cover"
                  onError={() => setImagePreview("")}
                />
              </div>
            )}
          </div>

          {/* Live URL */}
          <div>
            <label htmlFor="liveUrl" className="mb-2 block text-sm font-semibold text-slate-300">
              Live Project URL (Optional)
            </label>
            <input
              type="url"
              id="liveUrl"
              name="liveUrl"
              value={formData.liveUrl}
              onChange={handleChange}
              placeholder="https://your-project.com"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
            />
          </div>

          {/* GitHub URL */}
          <div>
            <label htmlFor="githubUrl" className="mb-2 block text-sm font-semibold text-slate-300">
              GitHub Repository URL (Optional)
            </label>
            <input
              type="url"
              id="githubUrl"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleChange}
              placeholder="https://github.com/username/repo"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-fuchsia-400/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-violet to-accent-pink px-6 py-3 font-semibold text-white transition hover:shadow-glow"
            >
              <FaPlus />
              Add Project
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

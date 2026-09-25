import { useState } from "react";
import {
  FaEnvelope,
  FaLocationDot,
  FaPaperPlane,
  FaPhone,
} from "react-icons/fa6";
import { contactDetails } from "../data/siteData.js";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setStatus({ type: "success", message: result.message });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" data-section="contact" className="py-16 lg:py-24">
      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-accent-violet/20 via-white/5 to-accent-pink/20 p-8 shadow-2xl shadow-fuchsia-900/20">
            <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">Let's Work Together!</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-white">Tell me what you are building.</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200/90">
              I help teams shape product ideas into clean interfaces, robust APIs, and reliable delivery pipelines.
              If you need a partner for a new build or an existing product refresh, send a message and I’ll reply.
            </p>

            <div className="mt-8 space-y-4">
              {contactDetails.map((item) => {
                const iconMap = {
                  Email: FaEnvelope,
                  Phone: FaPhone,
                  Location: FaLocationDot,
                };
                const Icon = iconMap[item.label];

                return (
                  <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-fuchsia-300">
                      <Icon />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="font-semibold text-white">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-card rounded-[2rem] p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-400/40 focus:bg-white/[0.08]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-400/40 focus:bg-white/[0.08]"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-400/40 focus:bg-white/[0.08]"
                  placeholder="Tell me about your project"
                />
              </div>

              {status.message ? (
                <p className={`rounded-2xl border px-4 py-3 text-sm ${status.type === "success" ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" : "border-rose-400/30 bg-rose-400/10 text-rose-200"}`}>
                  {status.message}
                </p>
              ) : null}

              <button type="submit" disabled={isSubmitting} className="gradient-button w-full gap-3 disabled:cursor-not-allowed disabled:opacity-70">
                <FaPaperPlane />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

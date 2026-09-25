import { FaArrowRight, FaClock, FaPenNib } from "react-icons/fa6";
import SectionHeading from "./SectionHeading.jsx";
import { blogPosts } from "../data/siteData.js";

export default function Blog() {
  return (
    <section id="blog" data-section="blog" className="py-16 lg:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Blog"
          title="Thoughts on shipping better interfaces and systems."
          description="Placeholder articles you can replace with your own posts, case studies, or tutorials later."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title} className="glass-card rounded-3xl p-6 transition duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-fuchsia-300">
                <FaPenNib />
                {post.category}
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{post.description}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <FaClock />
                  {post.readTime}
                </span>
                <a href="#contact" className="inline-flex items-center gap-2 font-semibold text-fuchsia-300 transition hover:text-white">
                  Read More <FaArrowRight className="text-xs" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

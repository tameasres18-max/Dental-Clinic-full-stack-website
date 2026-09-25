import { useState } from "react";
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from "react-icons/fa6";
import SectionHeading from "./SectionHeading.jsx";
import { testimonials } from "../data/siteData.js";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  };

  const handleNext = () => {
    setActiveIndex((current) => (current === testimonials.length - 1 ? 0 : current + 1));
  };

  return (
    <section id="testimonials" data-section="testimonials" className="py-16 lg:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="A few words from people I've built with."
          description="Client feedback that reflects the mix of product thinking, technical depth, and delivery discipline I bring to each engagement."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <article className="glass-card rounded-3xl p-8 transition duration-300">
            <FaQuoteLeft className="text-3xl text-fuchsia-300" />
            <p className="mt-6 text-xl leading-9 text-slate-100">{activeTestimonial.quote}</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-violet to-accent-pink font-display text-lg font-bold text-white">
                {activeTestimonial.initials}
              </div>
              <div>
                <p className="font-semibold text-white">{activeTestimonial.name}</p>
                <p className="text-sm text-slate-400">{activeTestimonial.role}</p>
              </div>
            </div>
          </article>

          <div className="flex items-center gap-3 justify-self-start lg:justify-self-end">
            <button
              type="button"
              onClick={handlePrevious}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
              aria-label="Previous testimonial"
            >
              <FaArrowLeft />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-r from-accent-violet to-accent-pink text-white transition hover:scale-[1.03]"
              aria-label="Next testimonial"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

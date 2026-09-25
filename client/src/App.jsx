import { useEffect, useState } from "react";
import Blog from "./components/Blog.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import MyProjects from "./components/MyProjects.jsx";
import Services from "./components/Services.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Stats from "./components/Stats.jsx";
import Testimonials from "./components/Testimonials.jsx";

const sectionIds = ["home", "about", "services", "portfolio", "my-projects", "blog", "testimonials", "contact"];

function AboutSection() {
  return (
    <section id="about" data-section="about" className="py-16 lg:py-24">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="glass-card rounded-[2rem] p-8">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-fuchsia-300">About Me</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Building software that feels intentional and dependable.</h2>
          </div>
          
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-slate-300 backdrop-blur-xl">
            <p className="leading-8">
              I work across interface design, backend engineering, and delivery tooling to help products launch with
              less friction. My approach is practical: keep the stack modern, the code maintainable, and the UI sharp
              enough that the product feels premium from the first click.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: 0.3, rootMargin: "-10% 0px -40% 0px" }
    );

    sectionIds.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    
    <div className="relative min-h-screen overflow-x-hidden">
      <Sidebar activeSection={activeSection} isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <div className="md:pl-[280px]">
        <Navbar activeSection={activeSection} onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="relative">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-16 top-24 h-48 w-48 rounded-full bg-accent-violet/10 blur-3xl" />
            <div className="absolute right-6 top-[38rem] h-64 w-64 rounded-full bg-accent-pink/10 blur-3xl" />
            
          </div>
          
          
          <Hero />
          <AboutSection />
          <Services />
          <Projects />
          <MyProjects />
          <Stats />
          <Testimonials />
          <Blog />
          <Contact />
          <Footer />
        </main>
      </div>
    </div>
  );
}

import React from "react";
import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "E-commerce website",
    desc: "Immersive e-commerce website  showcasing futuristic clothing designs.",
    img: "/assets/Ecom.png",
    tags: ["MongoDB","Express","React","Node"],
    link: "#",
  }, 
  {
    id: 2,
    title: "GYM",
    desc: "Responsive gym website with modern design and smooth animations",
    img: "/assets/gym.png",
    tags: ["React", "CSS3"],
    link: "#",
  },
  {
    id: 3,
    title: "Dancing Studio",
    desc: "Responsive dance studio website with smooth animations and booking features",
    img: "/assets/dance.png",
    tags: ["React", "CSS3"],
    link: "#",
  },
  {
    id: 4,
    title: "hospital",
    desc: "Responsive hospital website with a clean design and user-friendly interface",
    img: "/assets/hospital.png",
    tags: ["React", "Tailwind CSS"],
    link: "#",
  }, 
  
  {
    id: 5,
    title: "Suby Family Restaurant",
    desc: "Responsive restaurant website with a modern design and smooth transitions",
    img: "/assets/restaurent.png",
    tags: ["React", "Node.js", "Tailwind CSS"],
    link: "#",
  },

  {
    id: 6,
    title: "Chemeleon",
    desc: "Interactive website with dynamic color themes and animations.",
    img: "/assets/vecation.png",
    tags: ["React", "TailwindCSS", "Node.js"],
    link: "#",
    featured: true,
  },
];

export default function Projects() {
  return (
    <section className="products-section" aria-label="Featured projects" id="projects">
      <div className="container">
        <h2 className="products-title neon">Featured Projects</h2>

        <div className="cards-row">
          {projects.map((p) => (
            <article
              key={p.id}
              className={`proj-card ${p.featured ? "featured" : ""}`}
              aria-labelledby={`proj-${p.id}-title`}
            >
              <div className="preview" aria-hidden="true">
                <img src={p.img} alt={p.title} className="preview-img" />
              </div>

              <div className="card-body">
                <h3 id={`proj-${p.id}-title`} className="proj-title neon-small">
                  {p.title}
                </h3>

                <p className="proj-desc">{p.desc}</p>

                <div className="tags-row">
                  {p.tags.map((t, i) => (
                    <span key={i} className="tag">{t}</span>
                  ))}
                </div>

                <div className="card-footer">
                  <a
                    href={p.link}
                    className="visit"
                    title={`Open ${p.title}`}
                    aria-label={`Open ${p.title}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="arrow"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;

function HeroSpotlight({ hostRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let pointer = null;
    let frame = 0;

    const draw = () => {
      frame = 0;
      context.clearRect(0, 0, width, height);
      if (pointer && finePointer && !reducedMotion) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 190);
        glow.addColorStop(0, "rgba(216, 91, 53, 0.04)");
        glow.addColorStop(1, "rgba(216, 91, 53, 0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }
    };

    const scheduleDraw = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      scheduleDraw();
    };
    const movePointer = (event) => {
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      scheduleDraw();
    };
    const leavePointer = () => {
      pointer = null;
      scheduleDraw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener("pointermove", movePointer);
    host.addEventListener("pointerleave", leavePointer);
    window.addEventListener("resize", resize);
    resize();

    return () => {
      observer.disconnect();
      host.removeEventListener("pointermove", movePointer);
      host.removeEventListener("pointerleave", leavePointer);
      window.removeEventListener("resize", resize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas className="hero-spotlight" ref={canvasRef} aria-hidden="true" />;
}

const skillGroups = [
  {
    title: "Languages",
    skills: [["JavaScript", "javascript", "F7DF1E"], ["TypeScript", "typescript", "3178C6"], ["HTML5", "html5", "E34F26"], ["CSS3", "css", "663399"], ["SQL", "mysql", "4479A1"]],
  },
  {
    title: "Frontend",
    skills: [["Angular", "angular", "DD0031"], ["AngularJS", "angularjs", "E23237", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg"], ["React", "react", "61DAFB"], ["Storybook", "storybook", "FF4785"], ["Bootstrap", "bootstrap", "7952B3"]],
  },
  {
    title: "Backend & data",
    skills: [["Node.js", "nodedotjs", "5FA04E"], ["Express.js", "express", "FFFFFF"], ["PostgreSQL", "postgresql", "4169E1"], ["Redis", "redis", "FF4438"], ["Elasticsearch", "elasticsearch", "005571"], ["MongoDB", "mongodb", "47A248"], ["MySQL", "mysql", "4479A1"], ["REST APIs", "fastapi", "009688"]],
  },
  {
    title: "Tools & practices",
    skills: [["GitHub", "github", "181717"], ["Docker", "docker", "2496ED"], ["AWS", "amazonaws", "232F3E", "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"], ["Figma", "figma", "F24E1E"], ["Selenium", "selenium", "43B02A"]],
  },
];

const projects = [
  {
    name: "CM Portal 2.0",
    subtitle: "End-to-end fintech case management product for digital lending",
    stack: "Angular · Node.js · PostgreSQL · Redis · Elasticsearch · REST APIs",
    architecture: [
      ["Product", "Lending case management"],
      ["Frontend", "Angular"],
      ["API layer", "Node.js REST APIs"],
      ["Data systems", "PostgreSQL · Redis · Elasticsearch"],
    ],
    points: [
      "Owned end-to-end feature delivery for a lending case-management product, translating business requirements into technical work and shipping features with the team.",
      "Built Angular workflows and Node.js REST APIs for case tracking, status management, and data validation, working across PostgreSQL, Redis, and Elasticsearch.",
      "Designed REST API contracts around case workflows and built 20+ reusable Angular components. Architecture and infrastructure decisions were shared with teammates.",
      "Used Cursor and Kiro for AI-assisted code generation, code review, and debugging, helping accelerate delivery by 30%.",
    ],
  },
  {
    name: "ION.WEB",
    subtitle: "Enterprise design system",
    stack: "Angular · TypeScript · LESS/CSS · Storybook · Selenium",
    points: [
      "Built and maintained a shared Angular and TypeScript component library with 30+ production-ready components for enterprise applications.",
      "Created Storybook documentation and technical references so teams could understand component usage and follow consistent UI patterns.",
      "Helped reduce repeated UI development by 40% through reusable components and shared design system patterns.",
      "Contributed Selenium UI tests, lazy loading, and OnPush change detection to support component quality and rendering performance.",
    ],
  },
  {
    name: "AI documentation assistant",
    subtitle: "Retrieval-augmented generation (RAG)",
    stack: "Python · LangChain · OpenAI API · Vector databases",
    points: [
      "Built a Python and LangChain RAG workflow that answers engineering questions using documentation as its knowledge source.",
      "Generated vector embeddings for documentation and used semantic search to retrieve relevant context for each question.",
      "Passed retrieved context to the OpenAI API to produce documentation-grounded answers for engineering support.",
    ],
  },
  {
    name: "AI test case generator",
    subtitle: "Generative AI for test automation",
    stack: "JavaScript · TypeScript · LLMs · Selenium · CI/CD",
    points: [
      "Developed a JavaScript and TypeScript workflow that uses large language models to turn business requirements into structured test cases.",
      "Connected generated test cases with Selenium automation so they could support executable UI testing and QA workflows.",
      "Designed the workflow for CI/CD integration to help teams run generated tests as part of delivery and improve test coverage.",
    ],
  },
];

function App() {
  const heroRef = useRef(null);

  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top">Suraj Somani</a>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#approach">Beliefs</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a className="nav-contact" href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="intro-title" ref={heroRef}>
          <HeroSpotlight hostRef={heroRef} />
          <p className="status"><span></span> Software Developer · Pune, India</p>
          <h1 id="intro-title">Full-stack software developer</h1>
          <p className="summary">
            I build web applications for fintech and enterprise teams. My work
            spans Angular and React interfaces, Node.js services, REST APIs,
            databases, reusable components, and AI-assisted development.
          </p>
          <div className="hero-links">
            <a href="#experience">Explore my experience <Arrow /></a>
            <a href="#projects">See selected projects <Arrow /></a>
          </div>
        </section>

        <section className="core-principle" id="approach" aria-labelledby="approach-title">
          <p className="principle-label" id="approach-title">What I believe</p>
          <blockquote className="principle-quote">
            <p>
              <strong>Technology is a tool, not the point.</strong> I try to
              understand the problem and who it affects before choosing an
              approach. I may not have every answer upfront, so I stay curious,
              learn what I need, and work with others to find a useful solution.
              The outcome matters more than the stack.
            </p>
          </blockquote>
        </section>

        <section className="section" id="experience">
          <h2>Experience</h2>
          <div className="experience-list">
            <article className="experience-entry">
              <div className="experience-heading">
                <div><h3>Biz2X</h3><p>Software Developer · Pune, Maharashtra</p></div>
                <time dateTime="2026-03">Mar 2026 to present</time>
              </div>
              <ul>
                <li>Owned end-to-end feature delivery for CM Portal, a fintech case-management product for digital lending. Translated business requirements into technical specifications and worked with teammates on shared architecture and infrastructure.</li>
                <li>Built Angular frontend workflows and Node.js REST APIs, and worked across PostgreSQL, Redis, and Elasticsearch to deliver case tracking, status management, and data validation.</li>
                <li>Designed REST API contracts and built 20+ reusable Angular components to support maintainable, consistent feature delivery.</li>
                <li>Used Cursor and Kiro for AI-assisted code generation, review, and debugging, helping accelerate delivery by 30% in an Agile/Scrum environment.</li>
              </ul>
            </article>
            <article className="experience-entry">
              <div className="experience-heading">
                <div><h3>ION Group</h3><p>Software Developer · Pune, Maharashtra</p></div>
                <time dateTime="2024-01">Jan 2024 to Mar 2026</time>
              </div>
              <ul>
                <li>Led frontend development in the Core Architecture Team, building a shared Angular and TypeScript component library for enterprise applications.</li>
                <li>Developed and documented 30+ production-ready UI components in Storybook, helping standardise interface delivery and reduce repeated development work by 40%.</li>
                <li>Resolved 200+ production bugs and performance issues through debugging and profiling, and partnered with UX and backend teams on REST API integrations.</li>
                <li>Contributed Selenium UI tests, lazy loading, and OnPush change detection to support test coverage and responsive application performance.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section" id="projects">
          <h2>Selected Projects</h2>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-entry" key={project.name}>
                <span className="project-number">0{index + 1}</span>
                <div className="project-content">
                  <div className="project-heading">
                    <div><h3>{project.name}</h3><p>{project.subtitle}</p></div>
                    <span className="project-stack">{project.stack}</span>
                  </div>
                  {project.architecture && (
                    <div className="project-architecture" aria-label="CM Portal product architecture">
                      {project.architecture.map(([label, value]) => (
                        <div className="architecture-item" key={label}>
                          <span>{label}</span>
                          <strong>{value}</strong>
                        </div>
                      ))}
                    </div>
                  )}
                  <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <h2>Technical Skills</h2>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tech-grid">
                  {group.skills.map(([name, slug, color, iconUrl]) => (
                    <span className="tech" key={name}>
                      <img src={iconUrl || `https://cdn.simpleicons.org/${slug}/${color}`} alt="" width="22" height="22" loading="lazy" />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="skill-note">
            Also familiar with AWS, CI/CD, jQuery, Bootstrap, Jira, NPM, Cursor,
            Kiro, generative AI, retrieval-augmented generation, prompt engineering,
            object-oriented programming, design patterns, high-level design,
            data structures and algorithms, WCAG accessibility, responsive design,
            unit and component testing, and Agile/Scrum.
          </p>
        </section>

        <section className="section education" id="education">
          <h2>Education & Achievements</h2>
          <div className="education-grid">
            <article>
              <h3>Pune Institute of Computer Technology</h3>
              <p>Bachelor of Engineering, Electronics and Telecommunication</p>
              <p className="muted">Jun 2020 to Jun 2024 · CGPA 8.85 / 10</p>
            </article>
            <div className="credentials">
              <p><strong>IONathon Hackathon</strong><span>Built a full-stack task estimator for project planning.</span></p>
              <p><strong>McKinsey Forward</strong><span>McKinsey & Company, 2026</span></p>
              <p><strong>Agile Project Management</strong><span>Atlassian, 2025</span></p>
              <p><strong>Web Development</strong><span>Angela Yu, Udemy, 2023</span></p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="contact-heading">
          <p className="status"><span></span> Contact</p>
          <h2>Let’s talk about good work.</h2>
          <p className="footer-note">Full-stack engineering, fintech, and AI-assisted development.</p>
        </div>
        <div className="contact-details">
          <a href="mailto:surajsomanicontact@gmail.com"><span>Email</span><strong>surajsomanicontact@gmail.com</strong><Arrow /></a>
        </div>
        <div className="social-links" aria-label="Professional profiles">
          <a href="https://www.linkedin.com/in/surajsomani" target="_blank" rel="noreferrer"><span>Professional profile</span><strong>LinkedIn</strong><Arrow /></a>
          <a href="https://github.com/surajpict" target="_blank" rel="noreferrer"><span>Code and projects</span><strong>GitHub</strong><Arrow /></a>
        </div>
        <div className="copyright">© 2026 Suraj Somani · Pune, India</div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

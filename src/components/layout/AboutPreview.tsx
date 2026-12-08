
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../styles/editorial-sections.css';

gsap.registerPlugin(ScrollTrigger);


const capabilities = [
  {
    title: 'AI & Automation',
    category: 'INTELLIGENT SYSTEMS',
    description:
      'Exploring intelligent AI assistants, automated workflows and AI-powered solutions for practical business problems.',
    technologies: [
      'Python',
      'AI Agents',
      'LLM Integration',
      'Workflow Automation',
      'Prompt Engineering',
    ],
    status: 'Ongoing learning and development',
  },
  {
    title: 'Full-Stack Development',
    category: 'APPLICATION ENGINEERING',
    description:
      'Developing full-stack applications with modern frontend technologies, authentication, databases and API integrations.',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'API Integration',
      'Authentication',
    ],
    status: 'Independent project development',
  },
  {
    title: 'Frontend Development',
    category: 'WEB EXPERIENCES',
    description:
      'Building responsive, accessible and interactive web interfaces with a focus on usability and performance.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Design',
      'UI/UX Fundamentals',
    ],
    status: 'Demonstrated skills',
  },
  {
    title: 'Cloud & DevOps',
    category: 'INFRASTRUCTURE',
    description:
      'Working with cloud infrastructure, containerization, application deployment and CI/CD workflows through academic practicals.',
    technologies: [
      'AWS',
      'Docker',
      'Kubernetes',
      'Helm',
      'GitHub Actions',
    ],
    status: 'Academic exposure',
  },
  {
    title: 'Software Engineering',
    category: 'CORE FUNDAMENTALS',
    description:
      'Applying programming fundamentals, object-oriented concepts, database management and version control to software development.',
    technologies: [
      'C',
      'C++',
      'OOP',
      'DBMS',
      'Git',
      'GitHub',
      'Problem Solving',
    ],
    status: 'Academic foundations',
  },
];


export function AboutPreview() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const media = gsap.matchMedia();

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const elements =
          root.current?.querySelectorAll<HTMLElement>(
            '[data-scroll-reveal]',
          );

        elements?.forEach((element) => {
          gsap.fromTo(
            element,
            { y: 35 },
            {
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 90%',
                once: true,
              },
            },
          );
        });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="editorial-root">

      {/* ABOUT ME */}

      <section
        id="about"
        className="editorial-about page-width"
        aria-labelledby="about-heading"
        data-build-section="Introduction"
      >
        <div
          className="editorial-kicker"
          data-build="Introduction label"
        >
          <span>01 / INTRODUCTION</span>
          <span>PUNE, INDIA</span>
        </div>

        <div data-build="About heading">
          <h2
            id="about-heading"
            className="editorial-heading"
            data-scroll-reveal
          >
            Curiosity drives me.
            <br />
            <em>Engineering</em>
            <span className="editorial-accent">.</span>
          </h2>
        </div>

        <div className="editorial-about-grid">
          <div
            className="editorial-portrait"
            data-build="About portrait"
          >
            <div
              className="editorial-portrait-inner"
              data-scroll-reveal
            >
              <span className="portrait-coordinate">
                S4HiL / 01
              </span>

              <div
                className="editorial-orbit"
                aria-hidden="true"
              />

              <img
                src={`${import.meta.env.BASE_URL}assets/images/portrait-transparent.png`}
                alt="Sahil Mukesh Shah"
                loading="lazy"
              />

              <span className="portrait-index">
                INDEPENDENT DEVELOPER
              </span>
            </div>
          </div>

          <div
            className="editorial-biography"
            data-build="Professional biography"
          >
            <div data-scroll-reveal>
              <span className="editorial-small-label">
                WHO I AM
              </span>

              <h3>
                I'm Sahil Mukesh Shah
                <span>.</span>
              </h3>

              <p>
                A BCA undergraduate specializing
                in Cloud Virtualization at D Y Patil
                International University, Pune.
              </p>

              <p>
                I am interested in AI, intelligent
                automation, software engineering
                and full-stack development.
              </p>

              <p>
                My internship at Drip District
                gave me hands-on experience in
                Shopify development, responsive
                interfaces and website optimization.
              </p>

              <p>
                Under my personal brand S4HiL,
                I am developing independent projects
                in business automation, personal
                finance and AI assistance.
              </p>

              <a
                className="editorial-contact"
                href="#contact"
              >
                Let's connect
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <div
          className="editorial-facts"
          data-build="Professional facts"
        >
          <div>
            <small>01 / EDUCATION</small>
            <strong>BCA</strong>
            <span>Cloud Virtualization</span>
          </div>

          <div>
            <small>02 / EXPERIENCE</small>
            <strong>3 Months</strong>
            <span>Shopify Internship</span>
          </div>

          <div>
            <small>03 / SELECTED WORK</small>
            <strong>03</strong>
            <span>Independent Projects</span>
          </div>

          <div>
            <small>04 / AVAILABILITY</small>
            <strong>Open</strong>
            <span>To Technical Roles</span>
          </div>
        </div>
      </section>

      {/* TECHNICAL CAPABILITIES */}

      <section
        id="capabilities"
        className="editorial-capabilities page-width"
        aria-labelledby="capabilities-heading"
        data-build-section="Technical capabilities"
      >
        <div
          className="editorial-kicker"
          data-build="Capabilities label"
        >
          <span>02 / CAPABILITIES</span>
          <span>DESIGN. DEVELOP. AUTOMATE.</span>
        </div>

        <div data-build="Capabilities heading">
          <h2
            id="capabilities-heading"
            className="editorial-heading"
            data-scroll-reveal
          >
            What I can
            <br />
            <em>do.</em>
            <span className="editorial-accent">✳</span>
          </h2>
        </div>

        <div className="capability-list">
          {capabilities.map((item, index) => {
            const isOpen = active === index;
            const panelId = `capability-panel-${index}`;
            const buttonId = `capability-button-${index}`;

            return (
              <article
                className={`capability-row ${
                  isOpen ? 'is-open' : ''
                }`}
                key={item.title}
                data-build={item.title}
              >
                <button
                  id={buttonId}
                  type="button"
                  className="capability-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setActive((current) =>
                      current === index ? null : index,
                    )
                  }
                >
                  <span className="capability-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="capability-title">
                    {item.title}
                  </span>

                  <span className="capability-category">
                    {item.category}
                  </span>

                  <span
                    className="capability-icon"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus size={21} />
                    ) : (
                      <Plus size={21} />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="capability-panel"
                  inert={!isOpen}
                >
                  <div className="capability-panel-inner">
                    <div className="capability-panel-content">
                      <p>{item.description}</p>

                      <div className="technology-list">
                        {item.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>

                      <span className="capability-status">
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

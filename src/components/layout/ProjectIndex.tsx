
import type { CSSProperties } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowDown,
} from 'lucide-react';

import '../../styles/project-showcase.css';

type Project = {
  id: string;
  number: string;
  name: string;
  mark: string;
  category: string;
  status: string;
  accent: string;
  background: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  technologyNote: string;
  nextSteps: string;
  cover?: string;
  logo?: string;
  coverLabel?: string;
  screenshots?: {
    src: string;
    alt: string;
  }[];
  demoVideo?: string;
  demoUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    id: 'gym-automation',
    number: '01',
    name: 'Gym Automation System',
    mark: 'GYM.',
    category: 'Business Automation',
    status: 'Demo ready',

    accent: '#d2ff00',
    background: '#171d0c',

    cover: 'assets/projects/gym-automation/cover.webp',
    logo: 'assets/projects/gym-automation/logo.webp',
    coverLabel: 'Project branding',

    description:
      'A business automation system designed to digitize gym administration, simplify operational workflows and reduce repetitive manual tasks.',

    problem:
      'Managing gym memberships, renewals, payments and administrative activities manually can lead to fragmented information and unnecessary workload.',

    solution:
      'A centralized digital management system focused on organizing gym operations and simplifying repetitive administrative processes through automation.',

    features: [
      'Member management',
      'Membership renewal reminders',
      'Payment tracking',
      'Daily reporting',
      'Business process automation',
      'Centralized operational information',
    ],

    technologies: [
      'Business Automation',
      'Workflow Engineering',
      'Web Development',
      'Data Management',
    ],

    technologyNote:
      'The working demonstration is ready. Detailed implementation technologies and individual feature verification will be documented alongside the demo.',

    nextSteps:
      'Publish the working demonstration, add actual application screenshots and document the technical implementation.',
  },

  {
    id: 'spendsync',
    number: '02',
    name: 'SpendSync',
    mark: 'SS.',
    category: 'Personal & Shared Finance',
    status: 'In development',

    accent: '#34dcc7',
    background: '#092320',

    cover: 'assets/projects/spendsync/cover.webp',
    logo: 'assets/projects/spendsync/logo.webp',
    coverLabel: 'Product design concept',

    description:
      'An intelligent personal and shared expense management application designed to simplify financial tracking and connected spending experiences.',

    problem:
      'Managing personal expenses, subscriptions, budgets and shared finances across multiple applications can make everyday financial tracking unnecessarily complicated.',

    solution:
      'An iPhone-first progressive web application designed to centralize personal expense management and secure invitation-only shared financial spaces.',

    features: [
      'Personal expense tracking',
      'Secure individual accounts',
      'Invitation-only shared space',
      'Budgets and subscriptions',
      'Monthly expense reports',
      'Intelligent spending insights',
      'Cross-device synchronization',
      'Siri and Apple Shortcuts integration',
    ],

    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Progressive Web App',
    ],

    technologyNote:
      'Planned development stack. Interface visuals represent product design concepts rather than completed application screenshots.',

    nextSteps:
      'Develop authentication, database architecture, personal expense management and shared financial workflows.',
  },

  {
    id: 'aris-ai',
    number: '03',
    name: 'ARIS AI',
    mark: 'ARIS.',
    category: 'Artificial Intelligence',
    status: 'Coming soon',

    accent: '#d2ff00',
    background: '#101508',

    cover: 'assets/projects/aris-ai/cover.webp',
    logo: 'assets/projects/aris-ai/logo.webp',
    coverLabel: 'Product design concept',

    description:
      'A personalized intelligent desktop assistant designed to connect Mac and PC, automate everyday tasks and deliver seamless cross-device experiences.',

    problem:
      'Performing repetitive tasks and managing information across multiple computers often requires unnecessary manual effort and application switching.',

    solution:
      'ARIS AI is a planned intelligent personal assistant designed around natural language interaction, desktop automation and cross-device synchronization.',

    features: [
      'Natural language interaction',
      'Personalized AI assistance',
      'Voice interaction',
      'Desktop task automation',
      'Mac and PC integration',
      'Cross-device synchronization',
      'Context-aware assistance',
      'Intelligent workflow management',
    ],

    technologies: [
      'Artificial Intelligence',
      'AI Agents',
      'LLM Integration',
      'Desktop Automation',
      'API Integration',
    ],

    technologyNote:
      'Conceptual technical direction. The final implementation stack has not yet been established.',

    nextSteps:
      'Finalize the system architecture and begin development of the first functional ARIS AI prototype.',
  },
  {
    id: 'set-drip',
    number: '04',
    name: 'SET DRIP',
    mark: 'SET DRIP.',
    category: 'E-Commerce & Shopify Development',
    status: 'Storefront developed',
    accent: '#d2ff00',
    background: '#171717',
    cover: 'assets/projects/set-drip/cover.webp',
    logo: 'assets/projects/set-drip/logo.webp',
    coverLabel: 'Desktop storefront mockup',
    description:
      'A Shopify-powered fashion storefront for a Gen Z gym wear and streetwear brand, combining bold visual identity, responsive shopping experiences and branded customer communications.',
    problem:
      'A fashion brand needs a cohesive online storefront that makes product discovery straightforward across devices and carries its identity through the customer journey.',
    solution:
      'A branded Shopify storefront with customized theme presentation, product collections, store information pages and tailored Liquid-based customer email templates.',
    features: [
      'Shopify storefront and theme customization',
      'Responsive desktop and mobile presentation',
      'Branded product collections and visual merchandising',
      'Liquid-based customer notification templates',
      'Shipping, returns, sizing and FAQ content',
      'Checkout and payment configuration work',
    ],
    technologies: [
      'Shopify',
      'Shopify Liquid',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
      'Shopify Admin',
    ],
    technologyNote:
      'Development work focuses on Shopify customization and customer experience. The supplied desktop and mobile visuals are promotional mockups, not independently verified production screenshots. Checkout functionality and campaign performance are not claimed as verified.',
    nextSteps:
      'Continue validating the shopping experience, checkout, mobile usability and marketing integrations against real store activity.',
    screenshots: [
      {
        src: 'assets/projects/set-drip/mobile.webp',
        alt: 'SET DRIP mobile storefront and brand presentation mockup',
      },
    ],
    demoUrl: 'https://setdrip.shop/',
  },
];

const base = import.meta.env.BASE_URL;

function projectStyle(
  project: Project,
): CSSProperties {
  return {
    '--project-accent': project.accent,
    '--project-background': project.background,
  } as CSSProperties;
}

function ProjectVisual({
  project,
}: {
  project: Project;
}) {
  return (
    <div
      className={`showcase-visual ${
        project.cover ? 'has-cover' : ''
      }`}
      style={projectStyle(project)}
    >
      {project.cover ? (
        <img
          className="showcase-image"
          src={`${base}${project.cover}`}
          alt={`${project.name} — ${
            project.coverLabel ?? 'Project cover'
          }`}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="showcase-art"
          aria-hidden="true"
        >
          <div className="showcase-ring ring-one" />
          <div className="showcase-ring ring-two" />
          <div className="showcase-ring ring-three" />

          <span className="showcase-mark">
            {project.mark}
          </span>
        </div>
      )}
    </div>
  );
}

/* =========================================
   HOMEPAGE PROJECT SHOWCASE
   ========================================= */

export function ProjectIndex() {
  return (
    <section
      id="work"
      className="project-showcase page-width"
      aria-labelledby="projects-heading"
      data-build-section="Selected projects"
    >
      <div
        className="editorial-kicker"
        data-build="Projects section label"
      >
        <span>03 / SELECTED WORK</span>
        <span>INDEPENDENT PROJECTS</span>
      </div>

      <div data-build="Projects heading">
        <h2
          className="editorial-heading"
          id="projects-heading"
        >
          Ideas taking
          <br />
          <em>shape.</em>
        </h2>
      </div>

      <div className="showcase-list">
        {projects.map((project) => (
          <article
            className="showcase-card"
            key={project.id}
            style={projectStyle(project)}
            data-build={project.name}
          >
            <a
              className="showcase-visual-link"
              href={`${base}?project=${project.id}`}
              aria-label={`Explore ${project.name}`}
            >
              <ProjectVisual project={project} />

              <span
                className="showcase-hover-arrow"
                aria-hidden="true"
              >
                <ArrowUpRight size={24} />
              </span>
            </a>

            <div className="showcase-content">
              <div className="showcase-meta">
                <span>
                  {project.number} / {project.category}
                </span>

                <span className="showcase-status">
                  <i />
                  {project.status}
                </span>
              </div>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              {project.coverLabel && (
                <span className="showcase-caption">
                  {project.coverLabel}
                </span>
              )}

              <a
                className="showcase-action"
                href={`${base}?project=${project.id}`}
              >
                Explore project

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* =========================================
   DEDICATED PROJECT DETAIL PAGES
   ========================================= */

export function ProjectDetail({
  projectId,
}: {
  projectId: string;
}) {
  const project = projects.find(
    (item) => item.id === projectId,
  );

  if (!project) {
    return (
      <main className="case-study page-width">
        <h1>Project not found.</h1>

        <a href={`${base}#work`}>
          Return to portfolio
        </a>
      </main>
    );
  }

  const featureLabel =
    project.id === 'set-drip'
      ? 'Development scope'
      : project.id === 'gym-automation'
        ? 'Project functionality'
        : 'Planned features';

  return (
    <main
      id="main"
      className="case-study page-width"
      style={projectStyle(project)}
    >
      <nav className="case-nav">
        <a href={`${base}#work`}>
          <ArrowLeft size={17} />
          Back to portfolio
        </a>

        <a className="case-brand" href={base}>
          S4HiL.
        </a>
      </nav>

      <header className="case-header">
        <div className="showcase-meta">
          <span>
            PROJECT {project.number} / {project.category}
          </span>

          <span className="showcase-status">
            <i />
            {project.status}
          </span>
        </div>

        <h1>{project.name}</h1>

        <p>{project.description}</p>

        <div className="case-actions">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.id === 'set-drip' ? 'Visit live store' : 'Live demo'}
              <ArrowUpRight size={17} />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source code
              <ArrowUpRight size={17} />
            </a>
          )}

          <a href="#overview">
            Project overview
            <ArrowDown size={17} />
          </a>
        </div>
      </header>

      <div className="case-cover">
        <ProjectVisual project={project} />

        {project.coverLabel && (
          <span className="case-image-caption">
            {project.coverLabel}
          </span>
        )}
      </div>

      {/* Compact project branding */}

      {project.logo && (
        <section className="case-identity">
          <div className="case-branding">
            <img
              src={`${base}${project.logo}`}
              alt={`${project.name} branding`}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="case-identity-content">
            <span className="case-label">
              PROJECT IDENTITY
            </span>

            <h2>{project.name}.</h2>

            <p>
              {project.category}
            </p>

            <span className="showcase-status">
              <i />
              {project.status}
            </span>
          </div>
        </section>
      )}

      <section
        className="case-section"
        id="overview"
      >
        <span className="case-label">
          01 / THE PROBLEM
        </span>

        <h2>Why this project?</h2>

        <p>{project.problem}</p>
      </section>

      <section className="case-section">
        <span className="case-label">
          02 / THE SOLUTION
        </span>

        <h2>Building something useful.</h2>

        <p>{project.solution}</p>
      </section>

      <section className="case-section">
        <span className="case-label">
          03 / FUNCTIONALITY
        </span>

        <h2>{featureLabel}.</h2>

        {project.id === 'gym-automation' && (
          <p>
            Features highlighted in the project
            branding. Individual implementation
            details will be verified and documented
            with the working demo.
          </p>
        )}

        <div className="case-feature-list">
          {project.features.map(
            (feature, index) => (
              <div key={feature}>
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <strong>{feature}</strong>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </div>
            ),
          )}
        </div>
      </section>

      <section className="case-section">
        <span className="case-label">
          04 / TECHNOLOGY
        </span>

        <h2>Technical direction.</h2>

        <div className="case-tech-list">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <p>{project.technologyNote}</p>
      </section>

      {/* Future working screenshots */}

      {project.screenshots &&
        project.screenshots.length > 0 && (
          <section className="case-section">
            <span className="case-label">
              05 / GALLERY
            </span>

            <h2>{project.id === 'set-drip' ? 'Storefront mockups.' : 'Product in action.'}</h2>

            <div className="case-gallery">
              {project.screenshots.map((image) => (
                <img
                  key={image.src}
                  src={`${base}${image.src}`}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </section>
        )}

      {/* Future demonstration video */}

      {project.demoVideo && (
        <section className="case-section">
          <span className="case-label">
            PRODUCT DEMONSTRATION
          </span>

          <h2>See it in action.</h2>

          <video
            className="case-video"
            controls
            playsInline
            preload="metadata"
            src={`${base}${project.demoVideo}`}
          >
            Your browser does not support video playback.
          </video>
        </section>
      )}

      <section className="case-section">
        <span className="case-label">
          DEVELOPMENT ROADMAP
        </span>

        <h2>What's next?</h2>

        <p>{project.nextSteps}</p>
      </section>

      <section className="case-other-projects">
        <span className="case-label">
          KEEP EXPLORING
        </span>

        <h2>Other projects.</h2>

        {projects
          .filter((item) => item.id !== project.id)
          .map((item) => (
            <a
              key={item.id}
              href={`${base}?project=${item.id}`}
            >
              <div>
                <small>{item.category}</small>
                <strong>{item.name}</strong>
              </div>

              <ArrowUpRight size={22} />
            </a>
          ))}
      </section>

      <footer className="case-footer">
        <a href={`${base}#contact`}>
          Let's connect
          <ArrowUpRight size={17} />
        </a>

        <a href={base}>S4HiL.</a>
      </footer>
    </main>
  );
}

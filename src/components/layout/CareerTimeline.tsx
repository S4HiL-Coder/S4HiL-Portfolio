
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  GraduationCap,
} from 'lucide-react';

import '../../styles/career-timeline.css';

const education = [
  {
    number: '01',
    period: 'Aug 2024 — May 2027 (Expected)',
    institution: 'D Y Patil International University',
    qualification: 'Bachelor of Computer Applications',
    specialization: 'Cloud Virtualization',
    location: 'Akurdi, Pune',
    status: 'Currently pursuing',
  },
  {
    number: '02',
    period: '2022 — 2024',
    institution: 'Pemraj Sarda College',
    qualification: 'Higher Secondary Certificate',
    specialization: 'Science — Physics, Chemistry & Mathematics',
    location: 'Maharashtra State Board',
    status: 'Completed',
  },
  {
    number: '03',
    period: '2012 — 2022',
    institution: 'Renuka English Medium School',
    qualification: 'Secondary School Certificate',
    specialization: 'Secondary Education',
    location: 'Maharashtra State Board',
    status: 'Completed',
  },
];

const certificates = [
  {
    number: '01',
    title:
      'Introduction to Security Principles in Cloud Computing',
    issuer: 'Google Cloud',
    platform: 'Coursera',
    date: '20 November 2026',
    credential: 'R6D1TL577PKD',
    url: 'https://www.coursera.org/verify/R6D1TL577PKD',
  },
  {
    number: '02',
    title:
      'Beyond the Sustainable Development Goals (SDGs): Addressing Sustainability and Development',
    issuer: 'University of Michigan',
    platform: 'Coursera',
    date: '7 February 2026',
    credential: 'LSPYVWTZ5PL8',
    url: 'https://www.coursera.org/verify/LSPYVWTZ5PL8',
  },
];

export function CareerTimeline() {
  return (
    <div className="career-root">

      {/* PROFESSIONAL EXPERIENCE */}

      <section
        id="experience"
        className="career-section page-width"
        aria-labelledby="experience-heading"
        data-build-section="Professional experience"
      >
        <div
          className="editorial-kicker"
          data-build="Experience label"
        >
          <span>04 / EXPERIENCE</span>
          <span>PROFESSIONAL JOURNEY</span>
        </div>

        <div data-build="Experience heading">
          <h2
            id="experience-heading"
            className="editorial-heading"
          >
            Experience
            <br />
            <em>that matters.</em>
          </h2>
        </div>

        <article
          className="career-experience"
          data-build="Drip District internship"
        >
          <div className="career-experience-meta">
            <BriefcaseBusiness
              size={30}
              aria-hidden="true"
            />

            <span className="career-date">
              18 MAY 2026 — 18 AUG 2026
            </span>

            <span className="career-duration">
              3 MONTHS / INTERNSHIP
            </span>
          </div>

          <div className="career-experience-content">
            <h3>Drip District.</h3>

            <span className="career-role">
              Shopify Web Development Intern
            </span>

            <p>
              Gained hands-on experience developing
              and optimizing a Shopify storefront,
              with a focus on responsive interfaces,
              usability and website performance.
            </p>

            <ul className="career-responsibilities">
              {[
                'Customized storefront components using Shopify Liquid.',
                'Worked with HTML5, CSS3 and JavaScript.',
                'Configured storefront functionality using Shopify Admin.',
                'Supported responsive design and usability improvements.',
                'Contributed to website performance optimization and SEO.',
              ].map((item) => (
                <li key={item}>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="technology-list">
              {[
                'Shopify',
                'Liquid',
                'HTML5',
                'CSS3',
                'JavaScript',
                'SEO',
              ].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* EDUCATION */}

      <section
        id="education"
        className="career-section page-width"
        aria-labelledby="education-heading"
        data-build-section="Education"
      >
        <div
          className="editorial-kicker"
          data-build="Education label"
        >
          <span>05 / EDUCATION</span>
          <span>ACADEMIC JOURNEY</span>
        </div>

        <div data-build="Education heading">
          <h2
            id="education-heading"
            className="editorial-heading"
          >
            Always
            <br />
            <em>learning.</em>
            <span className="editorial-accent">✳</span>
          </h2>
        </div>

        <div className="career-timeline">
          {education.map((item) => (
            <article
              key={item.number}
              className="career-timeline-item"
              data-build={item.institution}
            >
              <div className="career-timeline-marker">
                <GraduationCap
                  size={22}
                  aria-hidden="true"
                />
              </div>

              <div className="career-timeline-body">
                <div className="career-timeline-meta">
                  <span>{item.period}</span>
                  <span>{item.status}</span>
                </div>

                <h3>{item.institution}</h3>

                <strong>{item.qualification}</strong>

                <p>{item.specialization}</p>

                <span className="career-location">
                  {item.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}

      <section
        id="certifications"
        className="career-section page-width"
        aria-labelledby="certifications-heading"
        data-build-section="Certifications"
      >
        <div
          className="editorial-kicker"
          data-build="Certifications label"
        >
          <span>06 / CERTIFICATIONS</span>
          <span>CONTINUOUS DEVELOPMENT</span>
        </div>

        <div data-build="Certifications heading">
          <h2
            id="certifications-heading"
            className="editorial-heading"
          >
            Beyond the
            <br />
            <em>classroom.</em>
          </h2>
        </div>

        <div className="credential-list">
          {certificates.map((certificate) => (
            <article
              key={certificate.credential}
              className="credential-row"
              data-build={certificate.title}
            >
              <div className="credential-icon">
                <Award
                  size={30}
                  aria-hidden="true"
                />
              </div>

              <div className="credential-content">
                <span className="credential-date">
                  {certificate.date}
                </span>

                <h3>{certificate.title}</h3>

                <p>
                  {certificate.issuer}
                  {' · '}
                  {certificate.platform}
                </p>

                <span className="credential-id">
                  Credential ID:
                  {' '}
                  {certificate.credential}
                </span>
              </div>

              <a
                className="credential-link"
                href={certificate.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${certificate.title}`}
              >
                <span>Verify credential</span>
                <ArrowUpRight
                  size={21}
                  aria-hidden="true"
                />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

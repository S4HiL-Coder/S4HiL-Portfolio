
import {
  ArrowUp,
  ArrowUpRight,
} from 'lucide-react';

import { portfolio } from '../../content/portfolio';
import { ResumeLink } from '../ui/ResumeLink';

import '../../styles/footer.css';

const roles = [
  'AI & Automation Developer',
  'Full-Stack Developer',
  'Software Developer',
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="site-footer"
      aria-labelledby="contact-title"
      tabIndex={-1}
      data-build-section="Contact and footer"
    >
      <div className="page-width footer-inner">

        {/* Section label and availability */}

        <div
          className="footer-kicker"
          data-build="Contact section label"
        >
          <span>07 / GET IN TOUCH</span>

          <span className="footer-availability">
            <i aria-hidden="true" />
            OPEN TO WORK
          </span>
        </div>

        {/* Main contact heading */}

        <div
          className="footer-contact-heading"
          data-build="Contact typography"
        >
          <h2 id="contact-title">
            Let's build
            <br />
            <em>something meaningful.</em>
          </h2>

          <a
            className="footer-contact-arrow"
            href={`mailto:${portfolio.identity.email}`}
            aria-label="Email Sahil Mukesh Shah"
          >
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.2}
            />
          </a>
        </div>

        {/* Professional email */}

        <div
          className="footer-email-wrap"
          data-build="Professional email"
        >
          <a
            className="footer-email"
            href={`mailto:${portfolio.identity.email}`}
          >
            {portfolio.identity.email}

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Contact information */}

        <div
          className="footer-information"
          data-build="Professional contact links"
        >
          <div className="footer-information-group">
            <span className="footer-small-label">
              AVAILABLE FOR
            </span>

            <ul className="footer-role-list">
              {roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>

            <p>
              Open to internships, full-time
              opportunities and relevant
              technical roles.
            </p>
          </div>

          <div className="footer-information-group">
            <span className="footer-small-label">
              LET'S CONNECT
            </span>

            <div className="footer-social-links">
              <a
                href={portfolio.identity.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />

                <span className="sr-only">
                  {' '}(opens in a new tab)
                </span>
              </a>

              <a
                href={portfolio.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />

                <span className="sr-only">
                  {' '}(opens in a new tab)
                </span>
              </a>

              <ResumeLink className="footer-resume" />
            </div>
          </div>

          <div className="footer-information-group">
            <span className="footer-small-label">
              BASED IN
            </span>

            <strong className="footer-location">
              {portfolio.identity.location}
            </strong>

            <p>
              Building independently.
              <br />
              Connecting globally.
            </p>
          </div>
        </div>

        {/* Oversized S4HiL wordmark */}

        <div
          className="footer-signature"
          data-build="Final S4HiL branding"
        >
          <div
            className="footer-orbit"
            aria-hidden="true"
          />

          <div
            className="footer-wordmark"
            aria-hidden="true"
          >
            <span className="footer-wordmark-text">
              {portfolio.identity.brand}
            </span>

            <span className="footer-wordmark-star">
              ✳
            </span>
          </div>

          <div className="footer-signature-caption">
            <span>INDEPENDENT DEVELOPER</span>
            <span>DESIGN × CODE × INTELLIGENCE</span>
          </div>
        </div>

        {/* Copyright and return to top */}

        <div
          className="footer-bottom"
          data-build="Final footer details"
        >
          <span>
            © {new Date().getFullYear()}
            {' '}
            Sahil Mukesh Shah
          </span>

          <span className="footer-credit">
            Designed & developed by S4HiL
          </span>

          <a href="#home">
            Back to top

            <ArrowUp
              size={15}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

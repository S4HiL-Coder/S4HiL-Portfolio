
import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolio } from '../../content/portfolio';
import '../../styles/cinematic-hero.css';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const portrait = portraitRef.current;

    if (!hero || !portrait) return;

    const media = gsap.matchMedia();

    media.add(
      '(min-width: 701px) and (prefers-reduced-motion: no-preference)',
      () => {
        gsap.fromTo(
          portrait,
          { y: 0 },
          {
            y: 65,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero hero--cinematic page-width"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero__eyebrow eyebrow">
        <span>Independent developer</span>
        <span>{portfolio.identity.location}</span>
      </div>

      <div className="hero__stage">
        {/* Animated orbital background */}

        <div
          className="hero__orbits"
          aria-hidden="true"
        >
          <div className="orbit orbit--one">
            <span className="orbit__particle" />
          </div>

          <div className="orbit orbit--two" />

          <div className="orbit orbit--three">
            <span className="orbit__particle" />
          </div>

          <div className="orbit orbit--four" />
        </div>

        <div
          className="hero__ambient"
          aria-hidden="true"
        />

        {/* Metallic typography */}

        <h1
          className="hero__title"
          id="hero-title"
          aria-label="Sahil Mukesh Shah — Developer portfolio"
        >
          PORTFOLIO
        </h1>

        <div className="hero__composition">

          {/* Professional introduction */}

          <div className="hero__role">
            <span className="eyebrow section-kicker">
              <span className="status-dot" />
              {portfolio.identity.name}
            </span>

            <p>
              AI & Automation
              <br />
              <em>Developer.</em>
            </p>

            <span className="hero__focus">
              Full-Stack Development
            </span>
          </div>

          {/* Transparent original portrait */}

          <figure className="hero__portrait">
            <img
              ref={portraitRef}
              src={`${import.meta.env.BASE_URL}assets/images/portrait-optimized.webp`}
              alt="Sahil Mukesh Shah wearing a black suit and glasses"
              decoding="async"
          loading="eager"
          fetchPriority="high"
        />

            <figcaption className="sr-only">
              Sahil Mukesh Shah — S4HiL.
            </figcaption>
          </figure>

          {/* Contact and availability */}

          <div className="hero__note">
            <span className="eyebrow">
              Available for opportunities
            </span>

            <p>
              Building intelligent systems.
              <br />
              Engineering digital experiences.
            </p>

            <a
              className="hero__contact-button"
              href="#contact"
            >
              Contact
              <ArrowUpRight
                size={15}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom information bar */}

      <div className="hero__baseline eyebrow">
        <span className="hero__availability">
          <span className="status-dot" />
          Open to work
        </span>

        <a
          href="#about"
          className="hero__scroll-link"
        >
          Scroll to explore
          <ArrowDown
            size={14}
            aria-hidden="true"
          />
        </a>

        <span className="hero__edition">
          Portfolio / 2026
        </span>
      </div>
    </section>
  );
}

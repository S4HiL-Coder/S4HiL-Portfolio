
import { AboutPreview } from '../components/layout/AboutPreview';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { Hero } from '../components/layout/Hero';

import {
  ProjectIndex,
  ProjectDetail,
} from '../components/layout/ProjectIndex';

import { CareerTimeline } from '../components/layout/CareerTimeline';
import { CinematicStory } from '../components/layout/CinematicStory';
import { RecruiterAssistant } from '../components/layout/RecruiterAssistant';

import { CursorSwarm } from '../animations/CursorSwarm';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

/* =========================================
   ACCESSIBLE CONSTRUCTION BYPASS
   ========================================= */

function stopConstruction() {
  const building = document.querySelector(
    '.build-overlay[data-active="true"]',
  );

  if (!building) return;

  /*
   * Reuse the cursor engine's existing
   * Escape cancellation handler.
   *
   * This restores all hidden content
   * and removes inert attributes.
   */

  window.dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'Escape',
    }),
  );
}

function handleSkipToContent() {
  stopConstruction();

  const main = document.getElementById('main');

  main?.focus({
    preventScroll: true,
  });
}

/* =========================================
   APPLICATION
   ========================================= */

export default function App() {
  useSmoothScroll();

  const projectId = new URLSearchParams(
    window.location.search,
  ).get('project');

  if (projectId !== null) {
    return <ProjectDetail projectId={projectId} />;
  }

  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onFocus={stopConstruction}
        onClick={handleSkipToContent}
      >
        Skip to content
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        <Hero />

        <AboutPreview />

        <CinematicStory />

        <ProjectIndex />

        <CareerTimeline />
      </main>

      <Footer />

      <CursorSwarm />

      <RecruiterAssistant />
    </>
  );
}

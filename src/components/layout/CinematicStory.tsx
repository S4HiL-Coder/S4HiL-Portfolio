
import type { PointerEvent } from 'react';
import { ArrowDownRight } from 'lucide-react';
import '../../styles/cinematic-story.css';

const base = import.meta.env.BASE_URL;

const visuals = [
  {
    id: 'gym',
    name: 'Gym Automation System',
    image: 'assets/projects/gym-automation/cover.webp',
  },
  {
    id: 'spend',
    name: 'SpendSync',
    image: 'assets/projects/spendsync/cover.webp',
  },
  {
    id: 'aris',
    name: 'ARIS AI',
    image: 'assets/projects/aris-ai/cover.webp',
  },
  {
    id: 'set-drip',
    name: 'SET DRIP',
    image: 'assets/projects/set-drip/cover.webp',
  },
];

export function CinematicStory() {
  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    if (event.pointerType !== 'mouse') return;

    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    stage.style.setProperty(
      '--motion-x',
      `${x * 14}deg`,
    );

    stage.style.setProperty(
      '--motion-y',
      `${y * -10}deg`,
    );
  }

  function resetPointer(
    event: PointerEvent<HTMLDivElement>,
  ) {
    event.currentTarget.style.setProperty(
      '--motion-x',
      '0deg',
    );

    event.currentTarget.style.setProperty(
      '--motion-y',
      '0deg',
    );
  }

  return (
    <section
      id="engineering"
      className="motion-story page-width"
      aria-labelledby="motion-heading"
      data-build-section="Engineering in motion"
    >
      <div
        className="editorial-kicker"
        data-build="Engineering section label"
      >
        <span>ENGINEERING IN MOTION</span>
        <span>S4HiL / 2026</span>
      </div>

      <div
        className="motion-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <div
          className="motion-grid"
          aria-hidden="true"
        />

        <div
          className="motion-orbits"
          aria-hidden="true"
        >
          <div className="motion-orbit orbit-a" />
          <div className="motion-orbit orbit-b" />
          <div className="motion-orbit orbit-c" />
        </div>

        <div
          className="motion-heading-wrap"
          data-build="Cinematic typography"
        >
          <h2
            className="motion-heading"
            id="motion-heading"
          >
            <span>IMAGINE.</span>
            <span>BUILD.</span>
            <span>AUTOMATE.</span>
          </h2>
        </div>

        <div className="motion-world">
          {visuals.map((visual) => (
            <div
              key={visual.id}
              className={`motion-panel motion-panel--${visual.id}`}
              data-build={`${visual.name} visual`}
              aria-hidden="true"
            >
              <div className="motion-panel-inner">
                <img
                  src={`${base}${visual.image}`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={visual.id === 'set-drip' ? 1672 : visual.id === 'aris' ? 1648 : 2048}
                  height={visual.id === 'set-drip' ? 941 : visual.id === 'aris' ? 928 : 682}
                />
              </div>
            </div>
          ))}

          <div
            className="motion-sphere sphere-one"
            aria-hidden="true"
            data-build="Metallic sphere"
          />

          <div
            className="motion-sphere sphere-two"
            aria-hidden="true"
          />

          <div
            className="motion-sphere sphere-three"
            aria-hidden="true"
          />
        </div>

        <div
          className="motion-coordinate coordinate-top"
          aria-hidden="true"
        >
          18° N / 73° E
        </div>

        <div
          className="motion-coordinate coordinate-bottom"
          aria-hidden="true"
        >
          INTELLIGENCE × ENGINEERING
        </div>
      </div>

      <div
        className="motion-bottom"
        data-build="Engineering statement"
      >
        <p>
          From ideas to
          <em> intelligent systems.</em>
        </p>

        <a href="#work">
          Explore selected work
          <ArrowDownRight
            size={18}
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}

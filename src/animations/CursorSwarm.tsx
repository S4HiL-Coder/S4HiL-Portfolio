
import { useEffect, useRef, useState } from 'react';

import {
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from 'lucide-react';

import '../styles/cursor-swarm.css';

const agents = [
  { name: 'Architect', color: '#d2ff00', speed: 1 },
  { name: 'Designer', color: '#b59aff', speed: 1.18 },
  { name: 'Developer', color: '#65cfff', speed: 0.92 },
  { name: 'Motion', color: '#ffb177', speed: 1.25 },
  { name: 'Content', color: '#ff9fc5', speed: 1.08 },
  { name: 'QA', color: '#eeeeee', speed: 0.85 },
];

const STORAGE_KEY = 's4hil-parallel-build-v2';

type Position = {
  x: number;
  y: number;
};

type BuildTarget = {
  element: HTMLElement;
  label: string;
  portrait: boolean;
};

type BuildControls = {
  play: () => void;
  skip: () => void;
  pause: () => void;
};

const clamp = (
  value: number,
  min: number,
  max: number,
) => Math.min(Math.max(value, min), Math.max(min, max));

const ease = (value: number) =>
  1 - Math.pow(1 - value, 3);

/* =========================================
   COLLECT INDEPENDENT CONSTRUCTION TASKS
   ========================================= */

function collectGroups(): BuildTarget[][] {
  const groups: BuildTarget[][] = [];
  const seen = new Set<HTMLElement>();

  function add(
    group: BuildTarget[],
    element: HTMLElement | null,
    label: string,
    portrait = false,
  ) {
    if (!element || seen.has(element)) return;

    const rect = element.getBoundingClientRect();

    if (rect.width < 1 || rect.height < 1) return;

    seen.add(element);

    group.push({
      element,
      label,
      portrait,
    });
  }

  function select(
    group: BuildTarget[],
    selector: string,
    label: string,
    portrait = false,
  ) {
    add(
      group,
      document.querySelector<HTMLElement>(selector),
      label,
      portrait,
    );
  }

  /* Navigation tasks */

  const header: BuildTarget[] = [];

  select(header, '.site-header .brand', 'S4HiL branding');

  select(
    header,
    '.site-header .primary-nav',
    'Primary navigation',
  );

  select(
    header,
    '.site-header .header-resume',
    'Résumé download',
  );

  select(
    header,
    '.site-header .nav-toggle',
    'Mobile navigation',
  );

  if (header.length) groups.push(header);

  /* Independent hero tasks */

  const hero: BuildTarget[] = [];

  select(hero, '.hero__eyebrow', 'Hero information');

  select(hero, '.hero__title', 'Metallic typography');

  select(
    hero,
    '.hero__portrait',
    'Portrait placement',
    true,
  );

  select(hero, '.hero__role', 'Developer introduction');

  select(hero, '.hero__note', 'Hiring availability');

  select(hero, '.hero__baseline', 'Hero status bar');

  if (hero.length) groups.push(hero);

  /* Remaining portfolio sections */

  const sections =
    document.querySelectorAll<HTMLElement>(
      'main [data-build-section], ' +
      'main #about, ' +
      'main #capabilities, ' +
      'main #engineering, ' +
      'main #work, ' +
      'main #experience, ' +
      'main #education, ' +
      'main #certifications',
    );

  sections.forEach((section) => {
    const group: BuildTarget[] = [];

    const elements = Array.from(
      section.querySelectorAll<HTMLElement>(
        '[data-build]',
      ),
    ).filter((element) => {
      const parent =
        element.parentElement?.closest('[data-build]');

      return !parent || !section.contains(parent);
    });

    if (elements.length) {
      elements.forEach((element) => {
        add(
          group,
          element,
          element.dataset.build ?? 'Portfolio content',
        );
      });
    } else {
      Array.from(section.children).forEach((element) => {
        if (element instanceof HTMLElement) {
          add(
            group,
            element,
            section.dataset.buildSection ??
              section.id ??
              'Portfolio section',
          );
        }
      });
    }

    if (group.length) groups.push(group);
  });

  /* Footer construction */

  const footer =
    document.querySelector<HTMLElement>('footer');

  if (footer) {
    const group: BuildTarget[] = [];

    let children = Array.from(footer.children);

    if (
      children.length === 1 &&
      children[0] instanceof HTMLElement &&
      children[0].children.length
    ) {
      children = Array.from(children[0].children);
    }

    children.forEach((element, index) => {
      if (element instanceof HTMLElement) {
        add(
          group,
          element,
          index === children.length - 1
            ? 'Final S4HiL branding'
            : 'Contact and footer',
        );
      }
    });

    if (group.length) groups.push(group);
  }

  return groups;
}

/* =========================================
   ROLE-BASED TASK ASSIGNMENT
   ========================================= */

function preferredAgent(target: BuildTarget) {
  const label = target.label.toLowerCase();

  if (
    target.portrait ||
    /portrait|sphere|motion|cinematic|visual/.test(label)
  ) {
    return 3;
  }

  if (/heading|typography|branding/.test(label)) {
    return 1;
  }

  if (/navigation|layout|section label/.test(label)) {
    return 0;
  }

  if (
    /biography|education|introduction|internship|university|school|college|certificate/.test(
      label,
    )
  ) {
    return 4;
  }

  if (/contact|résumé|availability|footer/.test(label)) {
    return 5;
  }

  return 2;
}

/* =========================================
   MAIN COMPONENT
   ========================================= */

export function CursorSwarm() {
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const [label, setLabel] = useState(
    'Initializing workspace',
  );

  const [canReplay, setCanReplay] = useState(
    () =>
      !window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches,
  );

  const overlayRef = useRef<HTMLDivElement>(null);

  const cursorRefs = useRef<
    (HTMLDivElement | null)[]
  >([]);

  const selectionRefs = useRef<
    (HTMLDivElement | null)[]
  >([]);

  const controls = useRef<BuildControls>({
    play: () => {},
    skip: () => {},
    pause: () => {},
  });

  useEffect(() => {
    const overlay = overlayRef.current;

    if (!overlay) return;

    const cursors = cursorRefs.current.slice();
    const selections = selectionRefs.current.slice();

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    const desktop = window.matchMedia(
      '(min-width: 701px) and ' +
        '(prefers-reduced-motion: no-preference)',
    );

    let targets: BuildTarget[] = [];
    let running = false;
    let isPaused = false;
    let disposed = false;
    let runId = 0;
    let completed = 0;

    let inertElements: {
      element: HTMLElement;
      previous: boolean;
    }[] = [];

    const positions: Position[] = agents.map(
      (_, index) => ({
        x: window.innerWidth * (0.12 + index * 0.12),
        y: window.innerHeight * (0.3 + (index % 3) * 0.16),
      }),
    );

    function isCurrent(id: number) {
      return !disposed && running && id === runId;
    }

    /* =====================================
       RESTORE ELEMENTS SAFELY
       ===================================== */

    function restoreTarget(element: HTMLElement) {
      element.classList.remove(
        's4hil-build-target',
        's4hil-build-portrait',
      );

      element.style.removeProperty('--build-opacity');
      element.style.removeProperty('--build-wipe');
      element.style.removeProperty('--build-rise');
    }

    function restorePage() {
      targets.forEach(({ element }) => {
        restoreTarget(element);
      });

      inertElements.forEach(
        ({ element, previous }) => {
          element.inert = previous;
        },
      );

      inertElements = [];

      document.documentElement.classList.remove(
        's4hil-building',
      );

      overlay?.setAttribute('data-active', 'false');

      cursors.forEach((cursor) => {
        if (cursor) cursor.style.opacity = '0';
      });

      selections.forEach((selection) => {
        if (selection) selection.style.opacity = '0';
      });
    }

    function stopBuild(updateState = true) {
      runId += 1;
      running = false;
      isPaused = false;

      restorePage();

      if (updateState && !disposed) {
        setActive(false);
        setPaused(false);
      }
    }

    /* =====================================
       INDEPENDENT ANIMATION CLOCK
       ===================================== */

    function animate(
      duration: number,
      update: (value: number) => void,
      id: number,
    ): Promise<boolean> {
      return new Promise((resolve) => {
        let elapsed = 0;
        let previousTime: number | null = null;

        function frame(time: number) {
          if (!isCurrent(id)) {
            resolve(false);
            return;
          }

          const delta =
            previousTime === null
              ? 0
              : Math.min(time - previousTime, 50);

          previousTime = time;

          if (!isPaused) {
            elapsed += delta;
          }

          const value = clamp(
            elapsed / Math.max(duration, 1),
            0,
            1,
          );

          update(value);

          if (value >= 1) {
            resolve(true);
            return;
          }

          window.requestAnimationFrame(frame);
        }

        window.requestAnimationFrame(frame);
      });
    }

    function wait(duration: number, id: number) {
      return animate(duration, () => {}, id);
    }

    /* =====================================
       CONTROLLED AUTO-SCROLL
       ===================================== */

    function scrollToPosition(
      destination: number,
      duration: number,
      id: number,
    ) {
      const start = window.scrollY;

      const max = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight,
      );

      const end = clamp(destination, 0, max);

      return animate(
        duration,
        (value) => {
          window.scrollTo(
            0,
            start + (end - start) * ease(value),
          );
        },
        id,
      );
    }

    function headerHeight() {
      return (
        document
          .querySelector('.site-header')
          ?.getBoundingClientRect().height ?? 76
      );
    }

    async function bringIntoView(
      target: BuildTarget,
      id: number,
    ) {
      if (target.element.closest('.site-header')) {
        return true;
      }

      const rect =
        target.element.getBoundingClientRect();

      const top = headerHeight() + 20;

      const bottom = window.innerHeight - 110;

      if (
        rect.top >= top &&
        rect.top < bottom - 90
      ) {
        return true;
      }

      return scrollToPosition(
        window.scrollY + rect.top - top - 25,
        650,
        id,
      );
    }

    function isVisible(target: BuildTarget) {
      if (target.element.closest('.site-header')) {
        return true;
      }

      const rect =
        target.element.getBoundingClientRect();

      const top = headerHeight() + 10;
      const bottom = window.innerHeight - 105;

      const intersection =
        Math.min(rect.bottom, bottom) -
        Math.max(rect.top, top);

      return (
        intersection >=
        Math.min(45, rect.height * 0.5)
      );
    }

    /* =====================================
       EACH CURSOR HAS ITS OWN POSITION
       ===================================== */

    function moveCursor(
      index: number,
      x: number,
      y: number,
    ) {
      const cursor = cursors[index];

      if (!cursor) return;

      const finalX = clamp(
        x,
        10,
        window.innerWidth - 110,
      );

      const finalY = clamp(
        y,
        10,
        window.innerHeight - 95,
      );

      positions[index] = {
        x: finalX,
        y: finalY,
      };

      cursor.style.transform =
        `translate3d(${finalX}px, ${finalY}px, 0)`;

      cursor.style.opacity = '1';
    }

    /* =====================================
       INDEPENDENT CURVED MOVEMENT PATH
       ===================================== */

    function flyTo(
      index: number,
      x: number,
      y: number,
      duration: number,
      id: number,
    ) {
      const origin = positions[index] ?? {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      };

      const bend =
        (index % 2 === 0 ? -1 : 1) *
        (35 + index * 12);

      return animate(
        duration,
        (value) => {
          const t = ease(value);

          const arc =
            Math.sin(Math.PI * t) * bend;

          moveCursor(
            index,
            origin.x + (x - origin.x) * t + arc,
            origin.y + (y - origin.y) * t - arc * 0.4,
          );
        },
        id,
      );
    }

    /* =====================================
       INDEPENDENT SELECTION BOXES
       ===================================== */

    function drawSelection(
      index: number,
      element: HTMLElement,
      value: number,
    ) {
      const selection = selections[index];

      const agent = agents[index];

      if (!selection || !agent) return;

      const rect =
        element.getBoundingClientRect();

      const left = Math.max(0, rect.left);
      const top = Math.max(0, rect.top);

      const width = Math.max(
        0,
        Math.min(rect.right, window.innerWidth) -
          left,
      );

      const height = Math.max(
        0,
        Math.min(
          rect.bottom,
          window.innerHeight - 85,
        ) - top,
      );

      selection.style.left = `${left}px`;
      selection.style.top = `${top}px`;

      selection.style.width =
        `${width * value}px`;

      selection.style.height =
        `${height * value}px`;

      selection.style.borderColor = agent.color;

      selection.style.setProperty(
        '--selection-color',
        agent.color,
      );

      selection.style.opacity = '0.85';
    }

    /* =====================================
       BUILD ONE ELEMENT WITH ONE AGENT
       ===================================== */

    async function buildTarget(
      target: BuildTarget,
      agentIndex: number,
      delay: number,
      id: number,
    ) {
      const agent = agents[agentIndex];

      if (!agent) return false;

      const cursor = cursors[agentIndex];

      const selection = selections[agentIndex];

      const delayed = await wait(delay, id);

      if (!delayed || !isCurrent(id)) return false;

      const { element, portrait } = target;

      const rect = element.getBoundingClientRect();

      /* Every agent approaches its own target */

      const arrived = await flyTo(
        agentIndex,
        rect.left + 6,
        rect.top + 6,
        380 * agent.speed + agentIndex * 35,
        id,
      );

      if (!arrived || !isCurrent(id)) return false;

      const riseDistance =
        Math.max(rect.height, 100) * 1.1;

      const duration = portrait
        ? 1350
        : (650 + agentIndex * 65) * agent.speed;

      /* Reveal real content independently */

      const revealed = await animate(
        duration,
        (value) => {
          const smooth = ease(value);

          element.style.setProperty(
            '--build-opacity',
            String(Math.min(1, value * 4)),
          );

          if (portrait) {
            element.style.setProperty(
              '--build-rise',
              `${riseDistance * (1 - smooth)}px`,
            );

            moveCursor(
              agentIndex,
              rect.left + rect.width * 0.5,
              rect.bottom -
                Math.min(rect.height, 180) * smooth,
            );
          } else {
            element.style.setProperty(
              '--build-wipe',
              `${100 * (1 - smooth)}%`,
            );

            drawSelection(
              agentIndex,
              element,
              smooth,
            );

            moveCursor(
              agentIndex,
              rect.left + rect.width * smooth,
              rect.top +
                Math.min(rect.height, 110) * smooth,
            );
          }
        },
        id,
      );

      if (!revealed || !isCurrent(id)) {
        return false;
      }

      restoreTarget(element);

      if (selection) {
        selection.style.opacity = '0';
      }

      completed += 1;

      setProgress(
        Math.round(
          (completed / targets.length) * 100,
        ),
      );

      /* Finished agents disappear independently */

      const finished = await wait(140, id);

      if (!finished || !isCurrent(id)) {
        return false;
      }

      if (cursor) {
        cursor.style.opacity = '0';
      }

      return true;
    }

    /* =====================================
       PARALLEL TASK SCHEDULER
       ===================================== */

    async function runBatch(
      batch: BuildTarget[],
      id: number,
    ) {
      const used = new Set<number>();

      const assignments = batch.map((target) => {
        let agentIndex = preferredAgent(target);

        if (used.has(agentIndex)) {
          const available = agents.findIndex(
            (_, index) => !used.has(index),
          );

          if (available >= 0) {
            agentIndex = available;
          }
        }

        used.add(agentIndex);

        return {
          target,
          agentIndex,
        };
      });

      setLabel(
        `${assignments.length} independent ${
          assignments.length === 1 ? 'task' : 'tasks'
        }`,
      );

      /*
       * Each agent runs its own task.
       * No shared cursor movement timeline.
       */

      const results = await Promise.all(
        assignments.map(
          ({ target, agentIndex }, index) =>
            buildTarget(
              target,
              agentIndex,
              80 + index * 135,
              id,
            ),
        ),
      );

      return (
        isCurrent(id) &&
        results.every(Boolean)
      );
    }

    /* =====================================
       HIDE CONTENT BEFORE CONSTRUCTION
       ===================================== */

    function hideTargets() {
      targets.forEach(({ element, portrait }) => {
        element.classList.add(
          's4hil-build-target',
        );

        if (portrait) {
          element.classList.add(
            's4hil-build-portrait',
          );
        }

        element.style.setProperty(
          '--build-opacity',
          '0',
        );

        element.style.setProperty(
          '--build-wipe',
          portrait ? '0%' : '100%',
        );

        element.style.setProperty(
          '--build-rise',
          '0px',
        );
      });
    }

    /* =====================================
       START THE FULL PORTFOLIO BUILD
       ===================================== */

    async function startBuild() {
      if (
        running ||
        disposed ||
        reducedMotion.matches
      ) {
        return;
      }

      const groups = collectGroups();

      targets = groups.flat();

      if (!targets.length) return;

      const id = ++runId;

      running = true;
      isPaused = false;
      completed = 0;

      setActive(true);
      setPaused(false);
      setProgress(0);

      setLabel('Assigning independent tasks');

      document.documentElement.classList.add(
        's4hil-building',
      );

      overlay?.setAttribute('data-active', 'true');

      inertElements = Array.from(
        document.querySelectorAll<HTMLElement>(
          '.site-header, main, footer',
        ),
      ).map((element) => ({
        element,
        previous: element.inert,
      }));

      inertElements.forEach(({ element }) => {
        element.inert = true;
      });

      hideTargets();

      try {
        sessionStorage.setItem(STORAGE_KEY, 'true');
      } catch {
        // Storage may be unavailable.
      }

      try {
        const initialized =
          await scrollToPosition(0, 350, id);

        if (!initialized) return;

        /*
         * Process sections sequentially.
         * Process visible elements in parallel.
         */

        for (const group of groups) {
          let pending = [...group];

          while (pending.length > 0) {
            if (!isCurrent(id)) return;

            const first = pending[0];

            if (!first) break;

            const inView =
              await bringIntoView(first, id);

            if (!inView || !isCurrent(id)) return;

            const batch = [
              first,
              ...pending
                .slice(1)
                .filter(isVisible)
                .slice(0, agents.length - 1),
            ];

            const finished =
              await runBatch(batch, id);

            if (!finished) return;

            const finishedTargets = new Set(batch);

            pending = pending.filter(
              (target) => !finishedTargets.has(target),
            );

            const rested = await wait(180, id);

            if (!rested) return;
          }
        }

        if (!isCurrent(id)) return;

        setProgress(100);
        setLabel('Build complete');

        const returned =
          await scrollToPosition(0, 950, id);

        if (!returned) return;

        stopBuild();
      } catch {
        if (isCurrent(id)) {
          stopBuild();
        }
      }
    }

    /* =====================================
       PLAY / PAUSE / SKIP
       ===================================== */

    controls.current = {
      play: () => {
        void startBuild();
      },

      skip: () => {
        stopBuild();
      },

      pause: () => {
        if (!running) return;

        isPaused = !isPaused;
        setPaused(isPaused);
      },
    };

    /* =====================================
       MANUAL INTERACTION INTERRUPTS BUILD
       ===================================== */

    function interrupt(event: Event) {
      if (!running) return;

      if (
        event.target instanceof Element &&
        event.target.closest('.build-controls')
      ) {
        return;
      }

      stopBuild();
    }

    function handleKey(event: KeyboardEvent) {
      if (!running) return;

      if (event.key === 'Escape') {
        stopBuild();
        return;
      }

      if (
        [
          'ArrowUp',
          'ArrowDown',
          'PageUp',
          'PageDown',
          'Home',
          'End',
          ' ',
        ].includes(event.key)
      ) {
        interrupt(event);
      }
    }

    function handleVisibility() {
      if (document.hidden && running) {
        stopBuild();
      }
    }

    function handleMotionPreference() {
      setCanReplay(!reducedMotion.matches);

      if (reducedMotion.matches && running) {
        stopBuild();
      }
    }

    window.addEventListener(
      'wheel',
      interrupt,
      { passive: true, capture: true },
    );

    window.addEventListener(
      'touchstart',
      interrupt,
      { passive: true, capture: true },
    );

    window.addEventListener(
      'pointerdown',
      interrupt,
      true,
    );

    window.addEventListener(
      'keydown',
      handleKey,
    );

    document.addEventListener(
      'visibilitychange',
      handleVisibility,
    );

    reducedMotion.addEventListener(
      'change',
      handleMotionPreference,
    );

    /* =====================================
       AUTOMATIC FIRST VISIT
       ===================================== */

    let seen = false;

    try {
      seen =
        sessionStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      // Continue without session storage.
    }

    const hash = window.location.hash;

    const isHome =
      hash === '' || hash === '#home';

    const frame = window.requestAnimationFrame(() => {
      if (
        desktop.matches &&
        isHome &&
        window.scrollY < 40 &&
        (import.meta.env.DEV || !seen)
      ) {
        void startBuild();
      }
    });

    /* =====================================
       CLEANUP
       ===================================== */

    return () => {
      disposed = true;

      window.cancelAnimationFrame(frame);

      stopBuild(false);

      window.removeEventListener(
        'wheel',
        interrupt,
        true,
      );

      window.removeEventListener(
        'touchstart',
        interrupt,
        true,
      );

      window.removeEventListener(
        'pointerdown',
        interrupt,
        true,
      );

      window.removeEventListener(
        'keydown',
        handleKey,
      );

      document.removeEventListener(
        'visibilitychange',
        handleVisibility,
      );

      reducedMotion.removeEventListener(
        'change',
        handleMotionPreference,
      );
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="build-overlay"
      data-active={active ? 'true' : 'false'}
    >
      {/* Separate selection box for each agent */}

      {agents.map((agent, index) => (
        <div
          key={`selection-${agent.name}`}
          className="build-selection"
          ref={(element) => {
            selectionRefs.current[index] = element;
          }}
          aria-hidden="true"
        >
          <span className="selection-corner corner-tl" />
          <span className="selection-corner corner-tr" />
          <span className="selection-corner corner-bl" />
          <span className="selection-corner corner-br" />
        </div>
      ))}

      {/* Six independent cursors */}

      {agents.map((agent, index) => (
        <div
          key={agent.name}
          className="build-cursor"
          ref={(element) => {
            cursorRefs.current[index] = element;
          }}
          aria-hidden="true"
          style={{
            color: agent.color,
          }}
        >
          <svg
            width="22"
            height="26"
            viewBox="0 0 22 26"
            fill="none"
          >
            <path
              d="M2 2L20 14L11 16L7 24L2 2Z"
              fill="currentColor"
              stroke="#090909"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>

          <span className="build-cursor-label">
            <span>{agent.name}</span>
          </span>
        </div>
      ))}

      {/* Build controls */}

      <div
        className="build-controls"
        data-lenis-prevent=""
      >
        {active ? (
          <div className="build-console">
            <div className="build-console-top">
              <span className="build-indicator">
                <i />

                {paused
                  ? 'BUILD PAUSED'
                  : 'PARALLEL CONSTRUCTION'}
              </span>

              <span className="build-percentage">
                {progress}%
              </span>
            </div>

            <div
              className="build-progress"
              role="progressbar"
              aria-label="Portfolio construction"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div
                className="build-progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="build-console-bottom">
              <span className="build-task">
                {label}
              </span>

              <div className="build-actions">
                <button
                  type="button"
                  className="build-action"
                  aria-label={
                    paused
                      ? 'Resume build'
                      : 'Pause build'
                  }
                  onClick={() =>
                    controls.current.pause()
                  }
                >
                  {paused ? (
                    <Play size={15} />
                  ) : (
                    <Pause size={15} />
                  )}
                </button>

                <button
                  type="button"
                  className="build-skip"
                  onClick={() =>
                    controls.current.skip()
                  }
                >
                  Skip
                  <SkipForward size={15} />
                </button>
              </div>
            </div>
          </div>
        ) : canReplay ? (
          <button
            type="button"
            className="swarm-replay"
            onClick={() =>
              controls.current.play()
            }
          >
            <RotateCcw
              size={15}
              aria-hidden="true"
            />

            <span>Replay Build</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}

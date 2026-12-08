
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia(
      '(min-width: 701px) and (prefers-reduced-motion: no-preference)',
    );

    let lenis: Lenis | null = null;

    const tick = (time: number) => {
      lenis?.raf(time * 1000);
    };

    function destroy() {
      gsap.ticker.remove(tick);

      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    }

    function synchronize() {
      const building = document.querySelector(
        '.build-overlay[data-active="true"]',
      );

      if (!media.matches || building) {
        destroy();
        return;
      }

      if (lenis) return;

      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        syncTouch: false,
      });

      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add(tick);

      ScrollTrigger.refresh();
    }

    const overlay = document.querySelector(
      '.build-overlay',
    );

    const observer = new MutationObserver(
      synchronize,
    );

    if (overlay) {
      observer.observe(overlay, {
        attributes: true,
        attributeFilter: ['data-active'],
      });
    }

    media.addEventListener(
      'change',
      synchronize,
    );

    synchronize();

    return () => {
      observer.disconnect();

      media.removeEventListener(
        'change',
        synchronize,
      );

      destroy();
    };
  }, []);
}

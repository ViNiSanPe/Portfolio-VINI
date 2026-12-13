import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-hero-scene',
  host: { 'aria-hidden': 'true' },
  template: '<canvas #canvas></canvas>',
})
export class HeroScene {
  readonly paused = input(false);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private update = () => {};

  constructor() {
    effect(() => {
      this.paused();
      this.update();
    });
    afterNextRender(() => {
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const desktop = window.matchMedia('(min-width: 900px)');
      if (typeof IntersectionObserver === 'undefined' || typeof ResizeObserver === 'undefined') {
        return;
      }

      const canvas = this.canvas().nativeElement;
      let visible = false;
      let loading = false;
      let stopped = false;
      let scene: ReturnType<typeof import('./orbital-renderer').createOrbitalRenderer>;
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection;
      const lowPower = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
      const eligible = () =>
        visible &&
        !document.hidden &&
        !motion.matches &&
        desktop.matches &&
        !connection?.saveData &&
        !lowPower &&
        !this.paused();

      const sync = async () => {
        if (!eligible()) {
          scene?.setRunning(false);
          return;
        }

        if (scene) {
          scene.setRunning(true);
          return;
        }
        if (loading) return;

        loading = true;
        try {
          const webgl = canvas.getContext('webgl2', {
            alpha: true,
            antialias: true,
            powerPreference: 'low-power',
          });
          if (!webgl) return;
          const { createOrbitalRenderer } = await import('./orbital-renderer');
          if (stopped) return;
          scene = createOrbitalRenderer(canvas, webgl);
          scene?.setRunning(eligible());
        } catch {
          // The illustration underneath remains available if rendering cannot start.
        }
      };

      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        void sync();
      });
      const update = () => void sync();
      this.update = update;
      observer.observe(canvas);
      motion.addEventListener('change', update);
      desktop.addEventListener('change', update);
      document.addEventListener('visibilitychange', update);

      this.destroyRef.onDestroy(() => {
        stopped = true;
        observer.disconnect();
        motion.removeEventListener('change', update);
        desktop.removeEventListener('change', update);
        document.removeEventListener('visibilitychange', update);
        scene?.dispose();
      });
    });
  }
}

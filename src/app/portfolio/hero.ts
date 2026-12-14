import { NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { assets, profile } from './portfolio.data';
import { HeroScene } from './hero-scene';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, HeroScene],
  templateUrl: './hero.html',
})
export class Hero {
  readonly resume = input<typeof assets.resume | null>(null);
  readonly paused = input(false);
  protected readonly profile = profile;
  protected readonly assets = assets;
  protected readonly portraitMissing = signal(false);
  protected readonly portraitReady = signal(false);
  protected readonly sceneAllowed = signal<boolean | null>(null);
  protected readonly sceneReady = signal(false);
  protected readonly sceneUnavailable = viewChild('sceneUnavailable');

  private readonly portrait = viewChild<ElementRef<HTMLImageElement>>('portraitImage');
  private readonly destroyRef = inject(DestroyRef);
  private introReleased = false;
  constructor() {
    effect(() => {
      if (this.introReleased) return;
      const allowScene = this.sceneAllowed();
      if (allowScene === null || !(this.portraitReady() || this.portraitMissing())) return;
      if (allowScene && !this.paused() && !this.sceneReady() && !this.sceneUnavailable()) return;

      const intro = document.querySelector('.site-preloader')?.getAnimations?.()[0];
      const timeout = intro?.effect?.getTiming().delay;
      const elapsed = intro?.currentTime;
      if (!intro || timeout === undefined || typeof elapsed !== 'number' || elapsed >= timeout) {
        return;
      }
      // Advance the existing CSS animation's hold while keeping at least one second visible.
      this.introReleased = true;
      intro.currentTime = Math.max(elapsed, timeout - Math.max(0, 1000 - elapsed));
    });

    afterNextRender({
      read: () => {
        const desktop = window.matchMedia('(min-width: 900px)');
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection;
        const lowPower = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
        const syncScene = () =>
          this.sceneAllowed.set(
            assets.enableThree &&
              desktop.matches &&
              !motion.matches &&
              !connection?.saveData &&
              !lowPower &&
              typeof IntersectionObserver !== 'undefined' &&
              typeof ResizeObserver !== 'undefined',
          );
        syncScene();
        desktop.addEventListener('change', syncScene);
        motion.addEventListener('change', syncScene);
        this.destroyRef.onDestroy(() => {
          desktop.removeEventListener('change', syncScene);
          motion.removeEventListener('change', syncScene);
        });

        const image = this.portrait()?.nativeElement;
        if (image?.complete && image.getAttribute('src')) {
          this.portraitReady.set(image.naturalWidth > 0);
          this.portraitMissing.set(!image.naturalWidth);
        }
      },
    });
  }
}

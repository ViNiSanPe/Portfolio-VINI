import { NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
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
  protected readonly sceneAllowed = signal(false);
  protected readonly sceneReady = signal(false);
  protected readonly loaderVisible = signal(false);
  protected readonly sceneImportFailed = viewChild('sceneImportFailed');

  private readonly portrait = viewChild<ElementRef<HTMLImageElement>>('portraitImage');
  private readonly destroyRef = inject(DestroyRef);
  private readonly visualsReady = computed(
    () =>
      this.portraitReady() &&
      (!this.sceneAllowed() || this.paused() || this.sceneReady() || this.sceneImportFailed()),
  );
  private finishLoading = () => {};

  constructor() {
    effect(() => {
      if (this.visualsReady()) this.finishLoading();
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
          if (!image.naturalWidth) this.portraitMissing.set(true);
          this.portraitReady.set(true);
        }

        const visitKey = 'portfolio-hero-loader-shown';
        const visitStorage = (() => {
          try {
            return sessionStorage.getItem(visitKey) ? null : sessionStorage;
          } catch {
            return undefined;
          }
        })();
        if (visitStorage === null) return;

        const showTimer = window.setTimeout(() => {
          if (!document.hidden && !this.visualsReady()) {
            this.loaderVisible.set(true);
            try {
              visitStorage?.setItem(visitKey, '1');
            } catch {
              // Storage can be disabled by browser settings.
            }
          }
        }, assets.visualLoading.delayMs);
        const timeout = window.setTimeout(
          () => this.finishLoading(),
          assets.visualLoading.timeoutMs,
        );
        this.finishLoading = () => {
          window.clearTimeout(showTimer);
          window.clearTimeout(timeout);
          this.loaderVisible.set(false);
        };
        this.destroyRef.onDestroy(this.finishLoading);
      },
    });
  }

  protected onPortraitError() {
    this.portraitMissing.set(true);
    this.portraitReady.set(true);
  }
}

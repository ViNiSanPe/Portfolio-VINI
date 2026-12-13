import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Hero } from './hero';
import { ProjectCase } from './project-case';
import {
  about,
  assets,
  certifications,
  education,
  experience,
  freelance,
  languages,
  navigation,
  profile,
  projects,
  skills,
  volunteering,
} from './portfolio.data';

@Component({
  selector: 'app-portfolio',
  imports: [Hero, ProjectCase],
  templateUrl: './portfolio.html',
})
export class Portfolio {
  protected readonly profile = profile;
  protected readonly navigation = navigation;
  protected readonly about = about;
  protected readonly experience = experience;
  protected readonly freelance = freelance;
  protected readonly projects = projects;
  protected readonly skills = skills;
  protected readonly education = education;
  protected readonly certifications = certifications;
  protected readonly volunteering = volunteering;
  protected readonly languages = languages;

  protected readonly activeSection = signal('');
  protected readonly menuOpen = signal(false);
  protected readonly motionPaused = signal(false);
  protected readonly reducedMotion = signal(false);
  protected readonly resume = signal<typeof assets.resume | null>(null);
  protected readonly copyStatus = signal('');
  protected readonly toggleMotion = (paused: boolean) => !paused;

  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly header = viewChild.required<ElementRef<HTMLElement>>('header');
  private readonly timeline = viewChild.required<ElementRef<HTMLElement>>('timeline');
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => {
      this.observePage();
      void this.checkResume();
    });
  }

  protected closeMenu(restoreFocus = false) {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    if (restoreFocus) this.menuButton().nativeElement.focus();
  }

  protected async copyEmail() {
    this.copyStatus.set('');
    try {
      await navigator.clipboard.writeText(profile.email);
      this.copyStatus.set('E-mail copiado.');
    } catch {
      this.copyStatus.set(
        'Não foi possível copiar automaticamente. Selecione o endereço acima para copiá-lo.',
      );
    }
  }

  private async checkResume() {
    if (!assets.resume.path) return;

    const controller = new AbortController();
    this.destroyRef.onDestroy(() => controller.abort());
    try {
      const response = await fetch(assets.resume.path, {
        headers: { Range: 'bytes=0-4' },
        signal: controller.signal,
      });
      if (!response.ok || !response.body) return;

      const reader = response.body.getReader();
      try {
        const decoder = new TextDecoder();
        let signature = '';
        while (signature.length < 5) {
          const chunk = await reader.read();
          if (chunk.done) break;
          signature += decoder.decode(chunk.value.subarray(0, 5 - signature.length));
        }
        if (signature === '%PDF-') {
          this.resume.set(assets.resume);
        }
      } finally {
        await reader.cancel();
      }
    } catch {
      // Download actions are only shown when the configured file is available.
    }
  }

  private observePage() {
    const header = this.header().nativeElement;
    const timeline = this.timeline().nativeElement;
    const sections = [
      ...this.host.nativeElement.querySelectorAll<HTMLElement>('[data-section]'),
    ].reverse();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 950px)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const threshold = Math.max(header.offsetHeight + 48, window.innerHeight * 0.37);
      const current = sections.find((section) => section.getBoundingClientRect().top <= threshold);
      this.activeSection.set(current?.dataset['section'] ?? '');

      const rect = timeline.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (threshold - rect.top) / Math.max(1, rect.height)));
      timeline.style.setProperty('--progress', String(progress));
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observeMotion = () => this.reducedMotion.set(reducedMotion.matches);
    const closeDesktopMenu = () => this.closeMenu();
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                entry.target.classList.toggle('in-view', entry.isIntersecting);
                if (entry.isIntersecting && !reducedMotion.matches)
                  entry.target.classList.add('was-in-view');
              }
              schedule();
            },
            { threshold: 0.1 },
          );

    sections.forEach((section) => observer?.observe(section));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reducedMotion.addEventListener('change', observeMotion);
    compact.addEventListener('change', closeDesktopMenu);
    observeMotion();
    const targetId = window.location.hash.slice(1);
    if (targetId) {
      const target = document.getElementById(targetId);
      target?.scrollIntoView({ behavior: 'instant' });
    }
    schedule();

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reducedMotion.removeEventListener('change', observeMotion);
      compact.removeEventListener('change', closeDesktopMenu);
    });
  }
}

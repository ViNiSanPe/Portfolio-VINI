import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { routes } from './app.routes';
import { Hero } from './portfolio/hero';
import { Portfolio } from './portfolio/portfolio';
import { assets, profile, projects } from './portfolio/portfolio.data';
import { ProjectCase } from './portfolio/project-case';

const mediaQuery = () => ({
  matches: false,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
});

beforeEach(() => {
  vi.stubGlobal('matchMedia', vi.fn(mediaQuery));
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('%PDF-1.7')));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Portfólio', () => {
  async function renderPortfolio() {
    await TestBed.configureTestingModule({ imports: [Portfolio] }).compileComponents();
    const fixture = TestBed.createComponent(Portfolio);
    await fixture.whenStable();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  }

  it('abre a página pela rota principal e apresenta o nome e a ordem editorial', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement;
    expect(page?.querySelector('h1')?.textContent?.trim()).toBe('Vini dos Santos.');
    expect(page?.querySelector('.page-timeline section')?.id).toBe('sobre');
    expect(page?.textContent).toContain('Representa Online');
    expect(page?.textContent).toContain('Fleet Force');
  });

  it('usa âncoras e fecha o menu com Escape, devolvendo o foco', async () => {
    const { fixture, page } = await renderPortfolio();
    const toggle = page.querySelector<HTMLButtonElement>('.menu-toggle')!;
    const nav = page.querySelector<HTMLElement>('nav')!;
    const anchor = nav.querySelector<HTMLAnchorElement>('a[href="#projetos"]')!;
    expect(page.querySelector(anchor.hash)).toBeTruthy();
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('menu-open')).toBe(true);
    anchor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(toggle);
  });

  it('atualiza a navegação ativa e o progresso com a posição da página', async () => {
    const { fixture, page } = await renderPortfolio();
    const sections = page.querySelectorAll<HTMLElement>('[data-section]');
    sections.forEach((section, index) => {
      vi.spyOn(section, 'getBoundingClientRect').mockReturnValue(
        new DOMRect(0, index < 3 ? 0 : 900, 800, 700),
      );
    });
    const timeline = page.querySelector<HTMLElement>('.page-timeline')!;
    vi.spyOn(timeline, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, -240, 800, 3000));
    window.dispatchEvent(new Event('scroll'));
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await fixture.whenStable();
    expect(page.querySelector('nav [aria-current="location"]')?.getAttribute('href')).toBe(
      '#projetos',
    );
    expect(Number(timeline.style.getPropertyValue('--progress'))).toBeGreaterThan(0);
  });

  it('expõe os destinos de contato e os três downloads com o nome configurado', async () => {
    const { page } = await renderPortfolio();
    const links = Array.from(page.querySelectorAll('a'), (link) => link.getAttribute('href'));
    expect(links).toEqual(
      expect.arrayContaining([
        profile.linkedin,
        profile.github,
        profile.whatsapp,
        profile.phoneHref,
        'mailto:' + profile.email,
      ]),
    );
    await vi.waitFor(() => {
      const downloads = Array.from(page.querySelectorAll<HTMLAnchorElement>('a[download]'));
      expect(downloads).toHaveLength(3);
      expect(downloads.every((link) => link.download === assets.resume.filename)).toBe(true);
      expect(downloads.every((link) => link.getAttribute('href') === assets.resume.path)).toBe(
        true,
      );
    });
  });

  it('omite os downloads quando o hosting devolve o HTML da aplicação', async () => {
    vi.mocked(fetch).mockResolvedValue(new Response('<!doctype html>'));
    const { page } = await renderPortfolio();
    expect(page.querySelector('a[download]')).toBeNull();
  });

  it('preserva o monograma editorial quando o retrato falha', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    page.querySelector('img')!.dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(page.querySelector('img')).toBeNull();
    expect(page.querySelector('.portrait-monogram')?.textContent).toBe('VS.');
  });

  it('renderiza imagem e links opcionais de um projeto e preserva os detalhes nativos', async () => {
    const fixture = TestBed.createComponent(ProjectCase);
    fixture.componentRef.setInput('project', projects[0]);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('.project-image, .project-links')).toBeNull();
    expect(page.querySelector('.project-visual')).toBeTruthy();
    const details = page.querySelector('details')!;
    expect(details.open).toBe(false);
    expect(details.querySelector('summary')?.textContent).toContain('Detalhes de engenharia');

    fixture.componentRef.setInput('project', {
      ...projects[0],
      image: { src: 'images/project.webp', alt: 'Interface do projeto', width: 640, height: 480 },
      repository: 'https://example.com/repository',
      demo: 'https://example.com/demo',
    });
    await fixture.whenStable();
    expect(page.querySelector('img')?.alt).toBe('Interface do projeto');
    expect(page.querySelector('.project-visual')).toBeNull();
    expect(
      Array.from(page.querySelectorAll<HTMLAnchorElement>('.project-links a'), (link) => link.href),
    ).toEqual(['https://example.com/repository', 'https://example.com/demo']);
  });
});

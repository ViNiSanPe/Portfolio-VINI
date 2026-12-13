import { NgOptimizedImage } from '@angular/common';
import { Component, input, signal } from '@angular/core';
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
}

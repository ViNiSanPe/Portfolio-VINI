import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import type { EngineeringProject } from './portfolio.data';

@Component({
  selector: 'app-project-case',
  imports: [NgOptimizedImage],
  templateUrl: './project-case.html',
})
export class ProjectCase {
  readonly project = input.required<EngineeringProject>();
}

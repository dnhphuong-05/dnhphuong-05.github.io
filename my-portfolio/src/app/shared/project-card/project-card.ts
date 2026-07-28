import { Component, inject, input } from '@angular/core';
import { Project } from '../../core/models/project.model';
import { ProjectTabService } from '../../core/state/project-tab.service';
import { LangService } from '../../core/state/lang.service';

const GROUP_LABEL = {
  en: { 'van-hanh-san': 'Platform Ops', 'ba-ui-ux': 'BA / UI-UX' },
  vi: { 'van-hanh-san': 'Vận hành sàn', 'ba-ui-ux': 'BA / UI-UX' },
} as const;

const SOURCE_LABEL = { en: 'Source', vi: 'Nguồn' };
const CTA_LABEL = { en: 'View project details →', vi: 'Xem chi tiết dự án →' };

@Component({
  selector: 'app-project-card',
  imports: [],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  private readonly tabService = inject(ProjectTabService);
  private readonly langService = inject(LangService);

  readonly project = input.required<Project>();
  readonly lang = this.langService.lang;

  secondaryLabel(): string | null {
    const secondary = this.project().secondaryGroup;
    return secondary ? GROUP_LABEL[this.lang()][secondary] : null;
  }

  sourceLabel(): string {
    return SOURCE_LABEL[this.lang()];
  }

  ctaLabel(): string {
    return CTA_LABEL[this.lang()];
  }

  openDetail(): void {
    this.tabService.openDetail(this.project());
  }
}

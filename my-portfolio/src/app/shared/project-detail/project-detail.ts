import { Component, HostListener, inject } from '@angular/core';
import { ProjectTabService } from '../../core/state/project-tab.service';
import { ProjectLinkType } from '../../core/models/project.model';
import { LangService } from '../../core/state/lang.service';

const LINK_ICON: Record<ProjectLinkType, string> = {
  github: '🐙',
  figma: '🎨',
  drawio: '🗺️',
  canva: '🖼️',
  demo: '🔗',
};

const UI = {
  en: {
    eyebrow: 'project file',
    achievements: 'What was achieved',
    skills: 'Key skills',
    links: 'Links',
    source: 'Source document',
    close: 'Close',
  },
  vi: {
    eyebrow: 'hồ sơ dự án',
    achievements: 'Đã đạt được & làm được',
    skills: 'Kỹ năng nổi bật',
    links: 'Liên kết',
    source: 'Nguồn tài liệu',
    close: 'Đóng',
  },
};

@Component({
  selector: 'app-project-detail',
  imports: [],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail {
  private readonly tabService = inject(ProjectTabService);
  private readonly langService = inject(LangService);

  readonly project = this.tabService.selectedProject;
  readonly lang = this.langService.lang;

  ui(): (typeof UI)['en'] {
    return UI[this.lang()];
  }

  close(): void {
    this.tabService.closeDetail();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  iconFor(type: ProjectLinkType): string {
    return LINK_ICON[type];
  }
}

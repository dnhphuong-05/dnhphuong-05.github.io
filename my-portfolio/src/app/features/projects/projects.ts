import { Component, computed, inject } from '@angular/core';
import { ProjectCard } from '../../shared/project-card/project-card';
import { ProjectDetail } from '../../shared/project-detail/project-detail';
import { ProjectScreen } from './project-screen/project-screen';
import { PROJECTS } from '../../core/data/projects.data';
import { ProjectTabService, ProjectViewMode } from '../../core/state/project-tab.service';
import { ProjectGroup } from '../../core/models/project.model';
import { LangService } from '../../core/state/lang.service';

const TABS: { id: ProjectGroup; label: { en: string; vi: string } }[] = [
  { id: 'van-hanh-san', label: { en: 'Platform Ops', vi: 'Vận hành sàn' } },
  { id: 'ba-ui-ux', label: { en: 'BA / UI-UX', vi: 'BA / UI-UX' } },
];

const UI = {
  en: {
    eyebrow: 'Projects',
    title: 'Projects I’ve built',
    hint: 'scroll for more projects →',
    screenView: 'Screen view',
    cardView: 'Card view',
  },
  vi: {
    eyebrow: 'Dự án',
    title: 'Các dự án đã thực hiện',
    hint: 'kéo ngang để xem thêm dự án →',
    screenView: 'Xem toàn màn hình',
    cardView: 'Xem dạng thẻ',
  },
};

@Component({
  selector: 'app-projects',
  imports: [ProjectCard, ProjectDetail, ProjectScreen],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  private readonly tabService = inject(ProjectTabService);
  private readonly langService = inject(LangService);

  readonly activeTab = this.tabService.activeTab;
  readonly viewMode = this.tabService.viewMode;
  readonly lang = this.langService.lang;
  readonly tabs = TABS;

  readonly filteredProjects = computed(() =>
    PROJECTS.filter((project) => project.primaryGroup === this.activeTab())
  );

  ui(): (typeof UI)['en'] {
    return UI[this.lang()];
  }

  selectTab(tab: ProjectGroup): void {
    this.tabService.setTab(tab);
  }

  setViewMode(mode: ProjectViewMode): void {
    this.tabService.setViewMode(mode);
  }
}

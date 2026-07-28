import { Injectable, signal } from '@angular/core';
import { Project, ProjectGroup } from '../models/project.model';

export type ProjectViewMode = 'screen' | 'card';

@Injectable({ providedIn: 'root' })
export class ProjectTabService {
  readonly activeTab = signal<ProjectGroup>('van-hanh-san');
  readonly selectedProject = signal<Project | null>(null);
  readonly viewMode = signal<ProjectViewMode>('screen');

  setTab(tab: ProjectGroup): void {
    this.activeTab.set(tab);
  }

  setViewMode(mode: ProjectViewMode): void {
    this.viewMode.set(mode);
  }

  openDetail(project: Project): void {
    this.selectedProject.set(project);
  }

  closeDetail(): void {
    this.selectedProject.set(null);
  }
}

import { Component, computed, effect, inject, signal } from '@angular/core';
import { PROJECTS } from '../../../core/data/projects.data';
import { themeFor } from '../../../core/data/project-theme.data';
import { ProjectTabService } from '../../../core/state/project-tab.service';
import { LangService } from '../../../core/state/lang.service';

const UI = {
  en: {
    eyebrow: 'Case study',
    of: 'of',
    context: 'Context',
    built: 'What I built',
    viewFull: 'View full case study →',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    prevImage: 'Previous image',
    nextImage: 'Next image',
    closeLightbox: 'Close',
  },
  vi: {
    eyebrow: 'Câu chuyện dự án',
    of: 'trong',
    context: 'Bối cảnh',
    built: 'Đã xây dựng',
    viewFull: 'Xem đầy đủ dự án →',
    prevProject: 'Dự án trước',
    nextProject: 'Dự án sau',
    prevImage: 'Ảnh trước',
    nextImage: 'Ảnh sau',
    closeLightbox: 'Đóng',
  },
};

@Component({
  selector: 'app-project-screen',
  imports: [],
  templateUrl: './project-screen.html',
  styleUrl: './project-screen.css',
})
export class ProjectScreen {
  private readonly tabService = inject(ProjectTabService);
  private readonly langService = inject(LangService);

  readonly lang = this.langService.lang;

  readonly filteredProjects = computed(() =>
    PROJECTS.filter((project) => project.primaryGroup === this.tabService.activeTab())
  );

  readonly screenIndex = signal(0);
  readonly imageIndex = signal(0);
  readonly lightboxImage = signal<string | null>(null);

  readonly currentProject = computed(() => {
    const list = this.filteredProjects();
    if (!list.length) return null;
    const idx = Math.min(this.screenIndex(), list.length - 1);
    return list[idx];
  });

  readonly theme = computed(() => themeFor(this.currentProject()?.id ?? ''));
  readonly mediaLayout = computed(() => this.theme().layout);

  readonly screenStyle = computed(() => {
    const t = this.theme();
    return {
      background: `linear-gradient(160deg, ${t.bgFrom} 0%, ${t.bgTo} 100%)`,
      '--accent': t.accent,
    };
  });

  readonly displayImages = computed(() => {
    const p = this.currentProject();
    if (!p || !p.images.length) return [] as string[];
    const imgs = p.images;
    const i = this.imageIndex();
    const pick = (offset: number) => imgs[(i + offset) % imgs.length];
    switch (this.mediaLayout()) {
      case 'duo':
        return imgs.length > 1 ? [pick(0), pick(1)] : [pick(0)];
      case 'grid':
        return imgs.length > 3
          ? [pick(0), pick(1), pick(2), pick(3)]
          : imgs.length > 1
            ? [pick(0), pick(1)]
            : [pick(0)];
      case 'mosaic':
        return imgs.length > 2 ? [pick(0), pick(1), pick(2)] : imgs.length > 1 ? [pick(0), pick(1)] : [pick(0)];
      default:
        return [pick(0)];
    }
  });

  private readonly resetOnTabChange = effect(() => {
    this.tabService.activeTab();
    this.screenIndex.set(0);
    this.imageIndex.set(0);
  });

  ui(): (typeof UI)['en'] {
    return UI[this.lang()];
  }

  nextProject(): void {
    const total = this.filteredProjects().length;
    if (!total) return;
    this.screenIndex.update((i) => (i + 1) % total);
    this.imageIndex.set(0);
  }

  prevProject(): void {
    const total = this.filteredProjects().length;
    if (!total) return;
    this.screenIndex.update((i) => (i - 1 + total) % total);
    this.imageIndex.set(0);
  }

  goToProject(index: number): void {
    this.screenIndex.set(index);
    this.imageIndex.set(0);
  }

  nextImage(): void {
    const total = this.currentProject()?.images.length ?? 0;
    if (!total) return;
    this.imageIndex.update((i) => (i + 1) % total);
  }

  prevImage(): void {
    const total = this.currentProject()?.images.length ?? 0;
    if (!total) return;
    this.imageIndex.update((i) => (i - 1 + total) % total);
  }

  openFullDetail(): void {
    const p = this.currentProject();
    if (p) this.tabService.openDetail(p);
  }

  openLightbox(img: string, event: MouseEvent): void {
    event.stopPropagation();
    this.lightboxImage.set(img);
  }

  closeLightbox(): void {
    this.lightboxImage.set(null);
  }
}

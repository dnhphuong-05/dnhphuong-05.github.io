import { Component, inject } from '@angular/core';
import { ProjectTabService } from '../../core/state/project-tab.service';
import { ProjectGroup } from '../../core/models/project.model';
import { LangService } from '../../core/state/lang.service';

interface SkillTile {
  abbr: string;
  name: { en: string; vi: string };
  bg: string;
  color: string;
}

const SOFTWARE_SKILLS: SkillTile[] = [
  { abbr: 'Fig', name: { en: 'Figma', vi: 'Figma' }, bg: '#0d0d0d', color: '#ffffff' },
  { abbr: 'Ps', name: { en: 'Photoshop', vi: 'Photoshop' }, bg: '#001e36', color: '#31a8ff' },
  { abbr: 'Ai', name: { en: 'Illustrator', vi: 'Illustrator' }, bg: '#330000', color: '#ff9a00' },
  { abbr: 'Ae', name: { en: 'After Effects', vi: 'After Effects' }, bg: '#00005b', color: '#9999ff' },
  { abbr: 'Pr', name: { en: 'Premiere Pro', vi: 'Premiere Pro' }, bg: '#00005b', color: '#9999ff' },
  { abbr: 'AI', name: { en: 'AI tools (n8n, ChatGPT)', vi: 'Công cụ AI (n8n, ChatGPT)' }, bg: 'linear-gradient(135deg,#ff6b35,#c1272d)', color: '#ffffff' },
];

const PLATFORMS = ['Shopee', 'Haravan', 'Lazada', 'TikTok Shop', 'GitHub'];

const UI = {
  en: {
    tagline: 'imagine the platform you’ll run, and build toward it',
    title1: 'Hi, I’m',
    name: 'Hoài Phương',
    subtitle: 'Bridging e-commerce platform operations and analytical, experience-driven design',
    ctaPrimary: 'View Platform Ops projects',
    ctaSecondary: 'View BA / UI-UX projects',
    doodle: 'try clicking around',
    badgeRole: 'E-commerce Student',
    badgeSub: 'UEL, VNU-HCM · Platform Ops & BA/UI-UX',
    badgeDuration: '2023 – 2027',
    platformsLabel: 'Platforms & tools I’ve used',
    skillsLabel: 'Software skills',
    stamp: 'GPA 8.45/10',
  },
  vi: {
    tagline: 'hình dung sàn bạn sẽ vận hành, rồi xây nên nó',
    title1: 'Xin chào, mình là',
    name: 'Hoài Phương',
    subtitle: 'Kết nối vận hành sàn thương mại và tư duy phân tích – thiết kế trải nghiệm số',
    ctaPrimary: 'Xem project Vận hành sàn',
    ctaSecondary: 'Xem project BA / UI-UX',
    doodle: 'bấm thử xem sao nè',
    badgeRole: 'Sinh viên Thương mại điện tử',
    badgeSub: 'ĐH Kinh tế - Luật, ĐHQG · Vận hành sàn & BA/UI-UX',
    badgeDuration: '2023 – 2027',
    platformsLabel: 'Nền tảng & công cụ đã dùng',
    skillsLabel: 'Kỹ năng phần mềm',
    stamp: 'GPA 8.45/10',
  },
};

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  private readonly tabService = inject(ProjectTabService);
  private readonly langService = inject(LangService);

  readonly lang = this.langService.lang;
  readonly softwareSkills = SOFTWARE_SKILLS;
  readonly platforms = PLATFORMS;

  ui(): (typeof UI)['en'] {
    return UI[this.lang()];
  }

  goToProjects(tab: ProjectGroup): void {
    this.tabService.setTab(tab);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }
}

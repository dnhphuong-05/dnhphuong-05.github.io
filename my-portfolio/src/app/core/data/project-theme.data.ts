import { MediaLayout } from '../models/project.model';

export interface ProjectTheme {
  bgFrom: string;
  bgTo: string;
  accent: string;
  layout: MediaLayout;
}

const DEFAULT_THEME: ProjectTheme = {
  bgFrom: '#33241a',
  bgTo: '#1c130c',
  accent: '#ffc857',
  layout: 'single',
};

// Colors are pulled from each project's own real brand/visual identity
// (logo, key-visual, or dominant UI palette), not a generic rotation.
export const PROJECT_THEMES: Record<string, ProjectTheme> = {
  'thuong-mai-dien-tu': {
    bgFrom: '#3a1220',
    bgTo: '#170509',
    accent: '#e0a83e',
    layout: 'grid',
  },
  'quan-tri-ban-le-truc-tuyen': {
    bgFrom: '#4a0f14',
    bgTo: '#1c0508',
    accent: '#d4a039',
    layout: 'mosaic',
  },
  'phat-trien-web-kinh-doanh-nang-cao': {
    bgFrom: '#3d0f0f',
    bgTo: '#160404',
    accent: '#e2672a',
    layout: 'grid',
  },
  'phat-trien-web-kinh-doanh': {
    bgFrom: '#241b12',
    bgTo: '#0d0906',
    accent: '#b8905a',
    layout: 'mosaic',
  },
  'phat-trien-thuong-mai-di-dong': {
    bgFrom: '#4a1530',
    bgTo: '#1c0812',
    accent: '#ff6f9c',
    layout: 'single',
  },
  'thuong-mai-mang-xa-hoi': {
    bgFrom: '#3a0f0f',
    bgTo: '#140505',
    accent: '#ff7a3d',
    layout: 'duo',
  },
  'cong-nghe-marketing': {
    bgFrom: '#0f1f3a',
    bgTo: '#050a14',
    accent: '#4a90d9',
    layout: 'duo',
  },
  'giai-phap-ai-trong-kinh-doanh': {
    bgFrom: '#0a2e2b',
    bgTo: '#04120f',
    accent: '#2fd9c4',
    layout: 'duo',
  },
  'phan-tich-thiet-ke-he-thong': {
    bgFrom: '#0d1f3d',
    bgTo: '#050b18',
    accent: '#4a90d9',
    layout: 'grid',
  },
  'phan-tich-du-lieu-web': {
    bgFrom: '#1a1240',
    bgTo: '#08051a',
    accent: '#8b7aff',
    layout: 'grid',
  },
  'ky-thuat-lap-trinh': {
    bgFrom: '#0f1a3a',
    bgTo: '#05081a',
    accent: '#4fd1e0',
    layout: 'duo',
  },
  'thiet-ke-do-hoa': {
    bgFrom: '#3a0f30',
    bgTo: '#140510',
    accent: '#ff4fa3',
    layout: 'mosaic',
  },
};

export function themeFor(projectId: string): ProjectTheme {
  return PROJECT_THEMES[projectId] ?? DEFAULT_THEME;
}

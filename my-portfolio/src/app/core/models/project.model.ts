import { LocalizedList, LocalizedText } from './localized.model';

export type ProjectGroup = 'van-hanh-san' | 'ba-ui-ux';

export type MediaLayout = 'single' | 'duo' | 'grid' | 'mosaic';

export type ProjectLinkType = 'github' | 'figma' | 'drawio' | 'canva' | 'demo';

export interface ProjectLink {
  type: ProjectLinkType;
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  primaryGroup: ProjectGroup;
  secondaryGroup?: ProjectGroup;
  summary: LocalizedText;
  skills: LocalizedList;
  sourceFile: string;
  images: string[];
  achievements: LocalizedList;
  links: ProjectLink[];
}

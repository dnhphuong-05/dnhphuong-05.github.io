import { LocalizedText } from './localized.model';

export interface ExperienceItem {
  id: string;
  title: LocalizedText;
  period: string;
  description: LocalizedText;
}

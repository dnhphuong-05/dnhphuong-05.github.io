import { Component, inject } from '@angular/core';
import { EXPERIENCE } from '../../core/data/experience.data';
import { LangService } from '../../core/state/lang.service';

const UI = {
  en: { eyebrow: 'Activities', title: 'My activity timeline', note: 'one step at a time, every day a little more...' },
  vi: { eyebrow: 'Hoạt động', title: 'Hành trình hoạt động', note: 'từng bước một, mỗi ngày một chút...' },
};

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  private readonly langService = inject(LangService);

  readonly items = EXPERIENCE;
  readonly lang = this.langService.lang;

  ui(): (typeof UI)['en'] {
    return UI[this.lang()];
  }
}

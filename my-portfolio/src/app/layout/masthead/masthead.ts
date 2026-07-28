import { Component, inject } from '@angular/core';
import { LangService } from '../../core/state/lang.service';

const NAV_LINKS = [
  { href: '#about', label: { en: 'About', vi: 'Về tôi' } },
  { href: '#experience', label: { en: 'Activities', vi: 'Hoạt động' } },
  { href: '#projects', label: { en: 'Projects', vi: 'Dự án' } },
  { href: '#contact', label: { en: 'Contact', vi: 'Liên hệ' } },
];

const ISSUE = {
  en: 'Portfolio Issue · No. 01',
  vi: 'Ấn bản Portfolio · Số 01',
};

@Component({
  selector: 'app-masthead',
  imports: [],
  templateUrl: './masthead.html',
  styleUrl: './masthead.css',
})
export class Masthead {
  private readonly langService = inject(LangService);

  readonly year = new Date().getFullYear();
  readonly navLinks = NAV_LINKS;
  readonly lang = this.langService.lang;

  issueLabel(): string {
    return `${ISSUE[this.lang()]} · ${this.year}`;
  }

  setLang(lang: 'en' | 'vi'): void {
    this.langService.setLang(lang);
  }
}

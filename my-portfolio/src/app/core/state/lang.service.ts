import { Injectable, signal } from '@angular/core';

export type Lang = 'en' | 'vi';

const STORAGE_KEY = 'portfolio-lang';

function readInitialLang(): Lang {
  if (typeof localStorage === 'undefined') return 'en';
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'vi' ? 'vi' : 'en';
}

@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>(readInitialLang());

  setLang(lang: Lang): void {
    this.lang.set(lang);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, lang);
    }
  }

  toggle(): void {
    this.setLang(this.lang() === 'en' ? 'vi' : 'en');
  }
}

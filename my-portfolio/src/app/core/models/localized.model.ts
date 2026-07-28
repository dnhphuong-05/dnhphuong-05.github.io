export interface Localized<T> {
  en: T;
  vi: T;
}

export type LocalizedText = Localized<string>;
export type LocalizedList = Localized<string[]>;

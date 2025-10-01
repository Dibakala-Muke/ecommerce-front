import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  constructor() { }

  private readonly STORAGE_KEY = 'lang';

  private currentLang = new BehaviorSubject<string>(
    this.loadInitialLang()
  );

  lang$ = this.currentLang.asObservable();
  private loadInitialLang(): string {
    if (typeof window !== 'undefined' && localStorage) {
      const storedLang = localStorage.getItem(this.STORAGE_KEY);
      if (storedLang === 'fr' || storedLang === 'en') {
        return storedLang;
      }
      localStorage.setItem(this.STORAGE_KEY, 'fr');
    }
    return 'fr';
  }

  switchLanguage(): void {
    const newLang = this.currentLang.value === 'fr' ? 'en' : 'fr';
    this.currentLang.next(newLang);

    if (typeof window !== 'undefined' && localStorage) {
      localStorage.setItem(this.STORAGE_KEY, newLang);
    }
  }

  getCurrentLang(): string {
    return this.currentLang.value;
  }
}

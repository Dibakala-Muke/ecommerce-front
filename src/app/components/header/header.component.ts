import { Component } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { NgIf } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [NgIf, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  darkMode = false;
  language: string = 'fr';
  isDropdownOpen = false;
  hideDropdownTimeout: any;

  onMouseEnter() {
    clearTimeout(this.hideDropdownTimeout);
    this.isDropdownOpen = true;
  }

  onMouseLeave() {
    this.hideDropdownTimeout = setTimeout(() => {
      this.isDropdownOpen = false;
    }, 200); // délai pour laisser le temps au clic
  }

  constructor(private langService: LanguageService) {}

  ngOnInit(): void {

    this.langService.lang$.subscribe(lang => this.language = lang);

    if (typeof window !== 'undefined' && localStorage) {
      const savedTheme = localStorage.getItem('theme');
      this.darkMode = savedTheme === 'dark';
      this.updateThemeClass();
    }
  }

  toggleLanguage() {
    this.langService.switchLanguage();
  }


  toggleDarkMode() {
    this.darkMode = !this.darkMode;

    if (typeof window !== 'undefined' && localStorage) {
      localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
    }

    this.updateThemeClass();
  }

  updateThemeClass() {
    const root = document.documentElement;

    if (this.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

  }
  showMobileMenu = false;
  showMobileDropdown = false;
}

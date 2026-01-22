import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
  }

  setLanguage(lang: 'en' | 'ja') {
    localStorage.setItem('lang', lang);
    this.translate.use(lang);
  }

  loadLanguage() {
    const lang = (localStorage.getItem('lang') as 'en' | 'ja') || 'en';
    this.translate.use(lang);
  }
}

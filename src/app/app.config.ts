import { ApplicationConfig, APP_INITIALIZER, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideHttpClient } from '@angular/common/http';

import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { LanguageService } from './core/services/language.service';

import { TRANSLATE_HTTP_LOADER_CONFIG } from '@ngx-translate/http-loader';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';


export function HttpLoaderFactory() {
  return new TranslateHttpLoader();
}


export function initializeLanguage(languageService: LanguageService) {
  return () => languageService.loadLanguage();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),

    {
  provide: TRANSLATE_HTTP_LOADER_CONFIG,
  useValue: {
    prefix: './assets/i18n/',
    suffix: '.json'
  }
},

    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory
        }
      })
    ),

    {
      provide: APP_INITIALIZER,
      useFactory: initializeLanguage,
      deps: [LanguageService],
      multi: true
    }, provideAnimationsAsync(), provideAnimationsAsync()
  ]
};

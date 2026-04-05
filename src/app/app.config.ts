import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideFileRouter, requestContextInterceptor, withExtraRoutes } from '@analogjs/router';
import { routes } from './app.routes';
import {providePrimeNG} from "primeng/config";
import Aura from '@primeuix/themes/aura';

export const appConfig: ApplicationConfig = {
  providers: [
    provideFileRouter(withExtraRoutes(routes)),
    provideHttpClient(
      withFetch(),
      withInterceptors([requestContextInterceptor])
    ),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          prefix: 'p',
          // this css ordering works well with tailwind
          cssLayer: {name: 'primeui', order: 'properties, base, primeui, utilities, components'},
          darkModeSelector: 'none',
        },
      },
    }),
  ],
};




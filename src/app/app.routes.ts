import { Routes } from '@angular/router';

    export const routes: Routes = [
      { path: '', pathMatch: 'full', redirectTo: '/1' },
      { path: '1', loadComponent: () => import('./pages/cdk-connected-overlay.page') },
      { path: '2', loadComponent: () => import('./pages/ngif.page') },
    ];

import { Routes } from '@angular/router';

    export const routes: Routes = [
      { path: '', pathMatch: 'full', redirectTo: '/1' },
      { path: '1', loadComponent: () => import('./pages/template-in-template/template-in-template.page') },
      { path: '2', loadComponent: () => import('./pages/css-content-after.page') },
      { path: '3', loadComponent: () => import('./pages/cdk-connected-overlay.page') },
      { path: '4', loadComponent: () => import('./pages/ngif.page') },
    ];

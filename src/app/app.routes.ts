import { Routes } from '@angular/router';

    export const routes: Routes = [
      { path: '', pathMatch: 'full', redirectTo: '/1' },
      { path: '1', loadComponent: () => import('./pages/primetable/primeng-table.page') },
      { path: '2', loadComponent: () => import('./pages/template-in-template/template-in-template.page') },
      { path: '4', loadComponent: () => import('./pages/css-content-after.page') },
      { path: '5', loadComponent: () => import('./pages/cdk-connected-overlay.page') },
      { path: '6', loadComponent: () => import('./pages/ngif.page') },
    ];

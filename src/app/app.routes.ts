import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    loadComponent: () => import('./components/layout/layout.component').then(m => m.LayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'requests',
        loadComponent: () => import('./components/request-list/request-list.component').then(m => m.RequestListComponent)
      },
      {
        path: 'requests/new',
        loadComponent: () => import('./components/request-create/request-create.component').then(m => m.RequestCreateComponent)
      },
      {
        path: 'requests/batch',
        loadComponent: () => import('./components/batch-process/batch-process.component').then(m => m.BatchProcessComponent)
      },
      {
        path: 'requests/:id',
        loadComponent: () => import('./components/request-detail/request-detail.component').then(m => m.RequestDetailComponent)
      },
      {
        path: '',
        redirectTo: '/requests',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/requests'
  }
];


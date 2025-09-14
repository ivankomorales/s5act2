import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent), title: 'Inicio' },
  { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then(m => m.GalleryComponent), title: 'Galería' },
  { path: '**', redirectTo: '' }
];

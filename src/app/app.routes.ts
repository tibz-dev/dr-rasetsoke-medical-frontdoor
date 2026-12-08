import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
export const routes: Routes = [
 { path: '', component: Home, title: 'Dr Rasetsoke Medical & Wellness Centre' },
 { path: 'services', loadComponent: () => import('./pages/services/services').then((m) => m.ServicesPage), title: 'Our Services | Dr Rasetsoke' },
 { path: 'doctors', loadComponent: () => import('./pages/doctors/doctors').then((m) => m.DoctorsPage), title: 'Our Team | Dr Rasetsoke' },
 { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then((m) => m.GalleryPage), title: 'Gallery | Dr Rasetsoke' },
 { path: 'faqs', loadComponent: () => import('./pages/faqs/faqs').then((m) => m.FaqsPage), title: 'FAQs | Dr Rasetsoke' },
 { path: '**', redirectTo: '' }
];
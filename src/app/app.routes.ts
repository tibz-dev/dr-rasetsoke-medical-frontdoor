import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
export const routes: Routes = [
 { path: '', component: Home, title: 'Dr Rasetsoke Medical & Wellness Centre' },
 { path: 'about', loadComponent: () => import('./pages/about/about').then((m) => m.AboutPage), title: 'About | Dr Rasetsoke' },
 { path: 'services', loadComponent: () => import('./pages/services/services').then((m) => m.ServicesPage), title: 'Our Services | Dr Rasetsoke' },
 { path: 'doctors', loadComponent: () => import('./pages/doctors/doctors').then((m) => m.DoctorsPage), title: 'Our Team | Dr Rasetsoke' },
 { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then((m) => m.GalleryPage), title: 'Gallery | Dr Rasetsoke' },
 { path: 'faqs', loadComponent: () => import('./pages/faqs/faqs').then((m) => m.FaqsPage), title: 'FAQs | Dr Rasetsoke' },
 { path: 'news', loadComponent: () => import('./pages/news/news').then((m) => m.NewsPage), title: 'News | Dr Rasetsoke' },
 { path: 'health-journal', loadComponent: () => import('./pages/blog/blog').then((m) => m.BlogPage), title: 'Health Journal | Dr Rasetsoke' },
 { path: 'careers', loadComponent: () => import('./pages/careers/careers').then((m) => m.CareersPage), title: 'Careers | Dr Rasetsoke' },
 { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage), title: 'Contact | Dr Rasetsoke' },
 { path: 'patient-portal', loadComponent: () => import('./pages/patient-portal/patient-portal').then((m) => m.PatientPortal), title: 'Patient Portal | Dr Rasetsoke' },
 { path: '**', redirectTo: '' }
];
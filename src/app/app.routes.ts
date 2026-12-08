import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
export const routes: Routes = [{ path: '', component: Home, title: 'Dr Rasetsoke Medical & Wellness Centre' }, { path: '**', redirectTo: '' }];
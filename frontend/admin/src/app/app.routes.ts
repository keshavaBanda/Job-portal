import { Applications } from './features/applications/applications';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard)
    },
    {
        path: 'users',
        loadComponent: () => import('./features/users/users').then(m => m.Users)
    },
    {
        path: 'jobs',
        loadComponent: () => import('./features/jobs/jobs').then(m=>m.Jobs)
    },
    {
        path: 'applications',
        loadComponent:() => import('./features/applications/applications').then(m=>m.Applications)
    }
];

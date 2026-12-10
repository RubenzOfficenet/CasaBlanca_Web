import { Routes } from '@angular/router';
import { roleGuard } from './role.guard'; // Ajusta la ruta a tu guard

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login').then(m => m.Login) 
  },

  {
    path: '',
    loadComponent: () => import('./pages/main-layout/main-layout').then(m => m.MainLayout),
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] } // Solo Administrador
      },
      { 
        path: 'egresos', 
        loadComponent: () => import('./pages/egresos/egresos').then(m => m.Egresos),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] } // Solo Administrador
      },
      { 
        path: 'ingresos', 
        loadComponent: () => import('./pages/ingresos/ingresos').then(m => m.Ingresos),
        canActivate: [roleGuard],
        data: { roles: ['Administrador', 'Usuario'] } // Ambos roles
      },
      { 
        path: 'inmuebles', 
        loadComponent: () => import('./pages/inmuebles/inmuebles').then(m => m.Inmuebles),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },
      { 
        path: 'usuarios', 
        loadComponent: () => import('./pages/usuarios/usuarios').then(m => m.Usuarios),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] } // Solo Administrador
      },
      { 
        path: 'eventos', 
        loadComponent: () => import('./pages/eventos/eventos').then(m => m.Eventos),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },
      { 
        path: 'eventos/eventosingresos', 
        loadComponent: () => import('./pages/eventos/eventosingresos/eventosingresos').then(m => m.Eventosingresos),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },
      { 
        path: 'eventos/eventosegresos', 
        loadComponent: () => import('./pages/eventos/eventosegresos/eventosegresos').then(m => m.Eventosegresos),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] } // Solo Administrador
      },
      { 
        path: 'shared/calendar-casa-blanca', 
        loadComponent: () => import('./shared/calendar-casa-blanca/calendar-casa-blanca').then(m => m.CalendarCasaBlanca),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      }
    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];
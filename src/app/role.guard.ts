import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
// Importa tu servicio de autenticación donde guardas el rol o token
// import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
    const router = inject(Router);
    // const authService = inject(AuthService);

    // 1. Obtén el rol del usuario actual (desde tu AuthService, Signal o localStorage)
    const rolUsuario = localStorage.getItem('rol-usuario') || '';

    debugger; // Puedes usar esto para depurar y ver el flujo de ejecución
    // 2. Si no hay sesión/rol, redirige al login
    if (!rolUsuario) {
        return router.createUrlTree(['/login']);
    }

    // 3. Lee los roles permitidos definidos en la ruta
    const rolesPermitidos = route.data['roles'] as string[] | undefined;

    // 4. Si la ruta no especifica roles o el usuario tiene el rol permitido, deja pasar
    if (!rolesPermitidos || rolesPermitidos.includes(rolUsuario)) {
        return true;
    }

    // 5. Si no tiene permiso, redirige a una ruta segura (ej. /ingresos o /shared/calendar-casa-blanca)
    return router.createUrlTree(['/ingresos']);
};
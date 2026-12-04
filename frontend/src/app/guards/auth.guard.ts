
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, catchError, of } from 'rxjs';

// Protects pages that require authentication
export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  // Verify the user's session with the backend
  return authService.checkSession().pipe(

    map(user => {
      if (user) {
        return true;
      }

      // Redirect visitors who are not logged in
      return router.createUrlTree(['/login']);
    }),

    catchError(() => {
      authService.currentUser.set(null);
      return of(router.createUrlTree(['/login']));
    })
  );
};

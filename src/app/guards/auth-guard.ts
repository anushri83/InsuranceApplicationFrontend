import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authentication } from '../services/authentication.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(Authentication);
  const router = inject(Router);

  // Check if a token even exists in localStorage
  const userRole = authService.getUserRole();

  if (!userRole) {
    // Not logged in! Bounce them back to the login screen
    router.navigate(['/login']);
    return false;
  }

 // Get the allowed roles specified for this particular route path
  const expectedRoles = route.data['roles'] as Array<string>;

  // Check if the user's decrypted JWT role matches the route requirements
  if (expectedRoles && expectedRoles.includes(userRole)) {
    return true; // Access granted! Let them view the component
  }

  // Role mismatch (e.g., a Customer trying to open /admin-dashboard)
  console.warn(`Security Breach: User with role ${userRole} denied access to ${state.url}`);

  // Send them back to login or an access-denied view
  router.navigate(['/login']);
  return false;
};

import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const preventGuard: CanActivateFn = () => {

  const authService = inject(AuthService)
  const router = inject(Router)

  if(authService.isLoggedIn()){
    router.navigate(['/programs'])
    return false
  }else{
    return true;
  }
};

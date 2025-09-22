import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService)
  const router = inject(Router)
  const toastr = inject(ToastrService);

  if (authService.isLoggedIn()) {
      return true;
  }else{
    toastr.info('Please login first');
     router.navigate(['/log']);
     return false
  }

};
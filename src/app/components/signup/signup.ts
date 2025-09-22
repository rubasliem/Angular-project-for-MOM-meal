import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth-service';


export const PasswordMatchValidator: ValidatorFn = (formGroup: AbstractControl): ValidationErrors | null => {
  const password = formGroup.get('password')?.value;
  const confPassword = formGroup.get('confPassword')?.value;

  if (password !== confPassword) {
    return { passwordMismatch: true };
  }

  return null;
};

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule,FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {

    signupForm:FormGroup

  constructor(private fb:FormBuilder,
    private toastr:ToastrService,
    private router :Router,
     private authService:AuthService){

    this.signupForm=this.fb.group({
    name: ['', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confPassword: ['', [Validators.required]],},
    { validators: PasswordMatchValidator
    
    })
  }

   signup(){
    console.log(this.signupForm.value)
    if(this.signupForm.invalid){
      this.toastr.error('Please fill in all required fields correctly')
      return
   }else{
    this.authService.signup([this.signupForm.value.name,
                             this.signupForm.value.email,
                             this.signupForm.value.mobile,
                             this.signupForm.value.password,
                             this.signupForm.value.confPassword])
    this.toastr.success('successfully signed up');
    this.router.navigate(['/log']);
   }
  }
}

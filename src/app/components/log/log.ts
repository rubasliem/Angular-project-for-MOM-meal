import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-log',
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './log.html',
  styleUrl: './log.css'
})
export class Log {

  loginForm:FormGroup

  loading:boolean =false

  constructor(private fb:FormBuilder,
              private toastr: ToastrService,
              private router :Router,
              private authService:AuthService){
    this.loginForm=this.fb.group({
    username: ['emilys', [Validators.required, Validators.minLength(4)]],
    password: ['emilyspass', [Validators.required, Validators.minLength(6)]]
    })
  }


login() {
  if (this.loginForm.invalid) {
    this.toastr.error('Please fill in all fields correctly');
    this.loading = true;
    return;
   }else{
    this.authService.login(this.loginForm.value.username,
                           this.loginForm.value.password).subscribe(()=>{
     this.toastr.success('successfully Logged-in');
     this.router.navigate(['/programs']);
                           })
     
     
   }
  }
}

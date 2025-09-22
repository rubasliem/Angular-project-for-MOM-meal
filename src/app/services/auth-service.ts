import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { IUserInfo } from '../models/iuser-info';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // private userInfo :IUserInfo[] =[]

  private token_key: string = 'token';

  private API_URL = environment.authApiUrl;

  constructor(private http: HttpClient, private router: Router) {}

 
  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/login`, {   // ؟؟؟defaultمش بيعديني غير ب (-_-)
    username,password
    }).pipe(
      tap(res => {
        this.saveToken(res.accessToken);
      })
    );
  }

  
  signup(user: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/signup`, user);
  }

 //المشكله ؟؟؟  (-_-)
  private saveToken(token: string) {
    localStorage.setItem(this.token_key, token);
  }

 
  removeToken() {
    localStorage.removeItem(this.token_key);
  }


  getToken(): string | null {
    return localStorage.getItem(this.token_key);
  }


  isLoggedIn(): boolean {
    if(this.getToken())
      return true

      return false
  }
  


  logout() {
    this.removeToken();
    this.router.navigate(['/signup']);
  }
}
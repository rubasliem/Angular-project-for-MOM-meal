import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class MealsServices {

  private API_URL = environment.mealsApiUrl;

  constructor(private http:HttpClient){}

  //   getRandomMeals(randomselection:string):Observable<any>{
  //   return this.http.get(`${this.API_URL}filter.php?c=${randomselection}`)
  // }

  getMealsByCategory(category:string):Observable<any>{
    return this.http.get(`${this.API_URL}filter.php?c=${category}`)
  }

  getMealsByName(name:string):Observable<any>{
    return this.http.get(`${this.API_URL}search.php?s=${name}`)
  }

  getMealsByDetails(id:string):Observable<any>{
    return this.http.get(`${this.API_URL}lookup.php?i=${id}`)
  }
}
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favorite',
  imports: [CommonModule],
  templateUrl: './favorite.html',
  styleUrl: './favorite.css'
})
export class Favorite {

  constructor(private router: Router){}
  //private location:Location,

  favorites:any[]=[]

  ngOnInit():void{
    this.loadFavorites()
  }

  loadFavorites(){
    const favs = localStorage.getItem('favorites')
    this.favorites = favs? JSON.parse(favs):[];

  }

  removeFavorite(idMeal: string) {
    this.favorites = this.favorites.filter(meal => meal.idMeal != idMeal)
    localStorage.setItem('favorites',JSON.stringify(this.favorites))
  }

  //   goBack(){
  //   this.location.back();
  // }

  goBack(){
    this.router.navigate(['/programs'])
  }
}

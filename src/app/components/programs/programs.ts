import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MealsServices } from '../../services/meals-services';
import { IMealsresponse } from '../../models/imealsresponse';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { HighlightShadow } from "../../directives/highlight-shadow";


@Component({
  selector: 'app-programs',
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule, HighlightShadow],
  templateUrl: './programs.html',
  styleUrl: './programs.css'
})
export class Programs {

   meals :IMealsresponse[]=[];
   favorites:IMealsresponse[]=[];
   searchTerm: string =''

   constructor(private toastr: ToastrService) {} 

   private mealSearvice= inject(MealsServices)

  ngOnInit():void{
    this.getMeals();
    this.loadFavorites();
  }

getMeals() {
  this.mealSearvice.getMealsByCategory('seafood')
    .subscribe((res: any) => {
      this.meals = res.meals || []; //  array
    });
}


  loadFavorites(){
    const favs= localStorage.getItem('favorites');
    this.favorites= favs?JSON.parse(favs):[]
    
  }

  isFavorite(meal:any):boolean{
    return this.favorites.some(fav=>fav.idMeal===meal.idMeal)
  }

toggleFavorite(meal: any) {
  if (this.isFavorite(meal)) {
    this.favorites = this.favorites.filter(fav => fav.idMeal !== meal.idMeal);
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
    this.toastr.info('Deleted from favorite', 'Favorite Removed');
  } else {
    this.favorites.push(meal);
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
    this.toastr.success('Added to favorite', 'Success');
  }
}



  searchMeals():void{
    const mealName = this.searchTerm.trim();
    if(!mealName){
      this.getMeals()
      return

    }else
      this.mealSearvice.getMealsByName(mealName)
      .subscribe((res:any)=>{
        this.meals =res.meals || [];
      },err=>{
        console.error(err)
        this.meals=[]
        this.toastr.error('Error searching meals')
      } )

    }
  }


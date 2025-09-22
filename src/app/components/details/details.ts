import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IMealsresponse } from '../../models/imealsresponse';
import { CommonModule, Location } from '@angular/common'; 
import { MealsServices } from '../../services/meals-services';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-details',
  imports: [RouterModule,CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {

  meal:IMealsresponse |any
  details:IMealsresponse|any
  safeYoutubeUrl: SafeResourceUrl |null =null //عشان يحول رابط اليوتيب للنك امن ويرضى يفتحه مباشرة 

  constructor(private route:ActivatedRoute,
              private mealsService:MealsServices,
              private location:Location,
              private sanitizer: DomSanitizer){}


  ngOnInit():void{
    const id = this.route.snapshot.paramMap.get('id')
if (id) {
  console.log('ID from URL:', id);
  this.mealsService.getMealsByDetails(id).subscribe((res: any) => {
    if (res.meals && res.meals.length > 0) {
      this.meal = res.meals[0];
      console.log('Meal loaded:', this.meal);

      this.safeYoutubeUrl = this.transformYoutubeLink(this.meal?.strYoutube || null);
    } else {
      console.warn('No meal details found for id:', id);
    }
  });
}
}


  loadDetailsFromStorage(id:string|any){

    this.mealsService.getMealsByDetails(id).subscribe(res=>this.meal=res.meals?.[0])
    console.log('Loaded meal:', this.meal)
  }

transformYoutubeLink(link: string | null): SafeResourceUrl | null {
  if (!link) return null;
  const videoId = link.split('v=')[1]?.split('&')[0];
  if (!videoId) return null;
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
}


  goBack(){
    this.location.back();
  }

}

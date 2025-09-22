import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideToastr, ToastrModule } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app/app.routes';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(App,{
  providers: [
    provideAnimations(),  //  بدل BrowserAnimationsModule
    provideToastr(), 
    provideRouter(routes),
    provideHttpClient()
  ]

});
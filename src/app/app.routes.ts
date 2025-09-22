import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Medicine } from './components/medicine/medicine';
import { Programs } from './components/programs/programs';
import { Favorite } from './components/favorite/favorite';
import { Signup } from './components/signup/signup';
import { Details } from './components/details/details';
import { NotFound } from './components/not-found/not-found';
import { preventGuard } from './guards/prevent-guard';
import { authGuard } from './guards/auth-guard';
import { Log } from './components/log/log';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'medicine',component:Medicine},
    {path:'programs',component:Programs,canActivate: [authGuard]},
    {path:'favorite',component:Favorite,canActivate: [authGuard]},
    {path:'log',component:Log,canActivate:[preventGuard]},
    {path:'signup',component:Signup,canActivate:[preventGuard]} ,
    {path:'details/:id',component:Details},
    {path:'**',component:NotFound}
];

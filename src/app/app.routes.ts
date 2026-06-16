import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Registration } from './registration/registration';
import { NotFoundPage } from './not-found-page/not-found-page';

export const routes: Routes = [
  // 1. If the URL is empty (http://localhost:4200), automatically send them to /login
  { path: '', redirectTo: 'registration', pathMatch: 'full' },
  
  //  Define the route for our login screen
  { path: 'login', component: Login },
  { path: 'home', component: Home },
  { path: 'registration', component: Registration },
  { path: 'notFound', component: NotFoundPage },


  //if any routes goes wrong or not found
  { path: '**', component: NotFoundPage }
];

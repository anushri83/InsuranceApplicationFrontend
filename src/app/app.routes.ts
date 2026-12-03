import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { AgentDashboard } from './agent-dashboard/agent-dashboard';
import { CustomerDashboard } from './customer-dashboard/customer-dashboard'
import { Registration } from './registration/registration';
import { NotFoundPage } from './not-found-page/not-found-page';
import {authGuard } from './guards/auth-guard'
import { ForgetPassword } from './forget-password/forget-password';

export const routes: Routes = [
  // 1. If the URL is empty (http://localhost:4200), automatically send them to /login
  { path: '', redirectTo: 'registration', pathMatch: 'full' },
  
  //  Define the route for our login screen
  { path: 'login', component: Login },
  { path: 'home', component: Home },
  { path: 'registration', component: Registration },
  { path: 'notFound', component: NotFoundPage },
  { path: 'forget-password', component: ForgetPassword },
  { path: 'admin-dashboard',
    component: AdminDashboard,
    canActivate: [authGuard],
    data: { roles: ['Admin'] } // Only allows users with a C# role matching "Admin"
  },
  {
    path: 'agent-dashboard',
    component: AgentDashboard,
    canActivate: [authGuard],
    data: { roles: ['Agent'] } // Only allows users with a C# role matching "Agent"
  },
  {
    path: 'customer-dashboard',
    component: CustomerDashboard,
    canActivate: [authGuard],
    data: { roles: ['Customer'] } // Only allows users with a C# role matching "Customer"
  },

  //if any routes goes wrong or not found
  { path: '**', component: NotFoundPage }
];

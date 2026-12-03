import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Authentication, LoginRequestDto } from '../services/authentication.service'

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, HttpClientModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private _AuthService: Authentication, private router: Router) {

  }

  OnSubmit(form: NgForm) {
    if (form.valid) {
      const loginPayLoad: LoginRequestDto=
      {
        email: form.value.email,
        password: form.value.password
      }

      this._AuthService.login(loginPayLoad).subscribe(
        {
          next: (response) => {
            console.log("login successfull and token is : ", response.token)

            const userRole = this._AuthService.getUserRole();

            //  Route dynamically based on the exact string text matching your C# UserRole enum
            switch (userRole) {
              case 'Admin':
                this.router.navigate(['/admin-dashboard']);
                break;
              case 'Agent':
                this.router.navigate(['/agent-dashboard']);
                break;
              case 'Customer':
                this.router.navigate(['/customer-dashboard']);
                break;
              default:
                console.warn('Unknown role encountered:', userRole);
                this._AuthService.logout(); // Clear token if invalid
                break;
            }
          },

          error: (err) => {
            console.error('Authentication error from server:', err);
            alert('Invalid credentials. Please try again.');
          }
        }
      );
    }
  }

}

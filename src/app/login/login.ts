import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Authentication, LoginRequestDto } from '../services/authentication'

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private _AuthService: Authentication) {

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
            localStorage.setItem(
              'token',
              response.token
            );
            localStorage.setItem(
              'expiry',
              response.expiration
            );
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

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';


// 1. Define the input shape matching your C# LoginDto
export interface LoginRequestDto {
  email: string;
  password: string;
}

// 2. Define what your backend returns (e.g., a JWT token string or object)
export interface LoginResponseDto {
  token: string;
  expiration: string;
}

@Injectable({ 
  providedIn: 'root'
})
export class Authentication {
  private loginURL = 'https://localhost:7246/api/Auth/login';
  constructor(private http: HttpClient) { }

  login(loginData: any): Observable<LoginResponseDto> 
  {
    return this.http.post<LoginResponseDto>(this.loginURL, loginData).pipe(
      map(response => {
        localStorage.setItem(
          'token',
          response.token
        );
        localStorage.setItem(
          'expiry',
          response.expiration
        );
        return response;
      })

    );
  }

  logout() {
    localStorage.removeItem('token');
  }

  getUserRole(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      // Decode the middle payload of the JWT string
      const decoded: any = jwtDecode(token);
      return  decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
    }
    catch (error) {
      console.error('Error decoding token', error);
      return null;
    }
  }
 }


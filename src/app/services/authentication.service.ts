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

export interface ResetPasswordRequestDto {
  Email: string;
  OTP: string;
  NewPassword: string;
}

@Injectable({ 
  providedIn: 'root'
})
export class Authentication {
  private loginURL = 'https://localhost:7246/api/Auth/login';
  private userURL = 'https://localhost:7246/api/User';
  constructor(private http: HttpClient) { }

  requestPasswordReset(email: string): Observable<string> {
    return this.http.post<string>(`${this.userURL}/forgot-password`, null, {
      params: { Email: email },
    });
  }

  verifyPasswordResetOtp(email: string, otp: string): Observable<string> {
    return this.http.post<string>(`${this.userURL}/verify-reset-otp`, { Email: email, OTP: otp });
  }

  resetPassword(email: string, otp: string, newPassword: string): Observable<string> {
    const request: ResetPasswordRequestDto = {
      Email: email,
      OTP: otp,
      NewPassword: newPassword,
    };
    return this.http.post<string>(`${this.userURL}/reset-password`, request);
  }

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


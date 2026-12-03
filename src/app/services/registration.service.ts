import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Define standard TypeScript interfaces matching your backend registration DTOs
export interface RegisterAdminDto {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  gender: number;
  aadhaarNumber: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
}

export interface RegisterAgentDto {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  gender: number;
  aadhaarNumber: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
}

export interface RegisterCustomerDto {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  dateOfBirth: string; // ISO format (yyyy-MM-dd)
  gender: number;
  aadhaarNumber: string;
  panNumber: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
}



@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private adminApiUrl = 'https://localhost:7246/api/User/Register/Admin';
  private agentApiUrl = 'https://localhost:7246/api/User/Register/Agent';
  private customerApiUrl = 'https://localhost:7246/api/User/register/customer';

  constructor(private http: HttpClient) { }

  registerAdmin(data: RegisterAdminDto): Observable<any>
  {
    return this.http.post(this.adminApiUrl, data);
  }

  registerAgent(data: RegisterAgentDto): Observable<any>
  {
    return this.http.post(this.agentApiUrl, data);
  }
  registerCustomer(data: RegisterCustomerDto): Observable<any> {
    return this.http.post(this.customerApiUrl, data);
  }
}


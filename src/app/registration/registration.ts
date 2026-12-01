import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common'; //* ngIf → comes from CommonModule
import { FormsModule, NgForm, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; //[(ngModel)] → comes from FormsModule
import { RegisterAdminDto, RegisterAgentDto, RegisterCustomerDto, RegistrationService } from '../services/registration.service';

@Component({
  selector: 'app-registration',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {

  userType = ''; // Can be 'Agent', 'Admin', or 'Customer' based on your HTML select dropdown
  adminForm: FormGroup;
  agentForm: FormGroup;
  customerForm: FormGroup;

  constructor(private register: RegistrationService, private fb: FormBuilder) {
    // build reactive forms
    this.adminForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      gender: ['', Validators.required],
      aadhaarNumber: ['', Validators.required],
      addressLine1: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', Validators.required]
    });

    this.agentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      gender: ['', Validators.required],
      aadhaarNumber: ['', Validators.required],
      addressLine1: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', Validators.required],
      bankName: ['', Validators.required],
      accountNumber: ['', Validators.required],
      ifscCode: ['', Validators.required]
    });

    this.customerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      aadhaarNumber: ['', Validators.required],
      panNumber: ['', Validators.required],
      addressLine1: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', Validators.required],
      bankName: ['', Validators.required],
      accountNumber: ['', Validators.required],
      ifscCode: ['', Validators.required]
    });
  }

  OnAdminSubmit()
  {
    if (this.adminForm.valid) {
      const v = this.adminForm.value;
      const formData: RegisterAdminDto = {
        name: v.name,
        email: v.email,
        password: v.password,
        phoneNumber: v.phoneNumber,
        gender: Number(v.gender),
        aadhaarNumber: v.aadhaarNumber,
        addressLine1: v.addressLine1,
        city: v.city,
        state: v.state,
        pincode: v.pincode
      };
      this.register.registerAdmin(formData).subscribe(
        {
          next: (response) =>
          {
            console.log("Registration successfull");
            this.adminForm.reset();
          },
          error: (err) =>
          {
            console.log("Registration failed");
          }
        })
    }
  }

  OnAgentSubmit()
  {
    if (this.agentForm.valid) {
      const v = this.agentForm.value;
      const formData: RegisterAgentDto = {
        name: v.name,
        email: v.email,
        password: v.password,
        phoneNumber: v.phoneNumber,
        gender: Number(v.gender),
        aadhaarNumber: v.aadhaarNumber,
        addressLine1: v.addressLine1,
        city: v.city,
        state: v.state,
        pincode: v.pincode,
        bankName: v.bankName,
        accountNumber: v.accountNumber,
        ifscCode: v.ifscCode
      };
      this.register.registerAgent(formData).subscribe(
        {
          next: (response) => {
            console.log("Registration successfull");
            this.agentForm.reset();
          },
          error: (err) => {
            console.log("Registration failed");
          }
        }
      )
    }
  }

  OnCustomerSubmit()
  {
    if (this.customerForm.valid) {
      const v = this.customerForm.value;
      const formData: RegisterCustomerDto = {
        name: v.name,
        email: v.email,
        password: v.password,
        phoneNumber: v.phoneNumber,
        dateOfBirth: v.dateOfBirth,
        gender: Number(v.gender),
        aadhaarNumber: v.aadhaarNumber,
        panNumber: v.panNumber,
        addressLine1: v.addressLine1,
        city: v.city,
        state: v.state,
        pincode: v.pincode,
        bankName: v.bankName,
        accountNumber: v.accountNumber,
        ifscCode: v.ifscCode
      };
      this.register.registerCustomer(formData).subscribe(
        {
          next: (response) => {
            console.log("Registration successfull");
            this.customerForm.reset();
          },
          error: (err) => {
            console.log("Registration failed");
          }
        }
      )
    }
  }
}

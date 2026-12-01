import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Authentication } from '../services/authentication.service';

type ResetStep = 'reset' | 'password' | 'complete';

@Component({
  selector: 'app-forget-password',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forget-password.html',
  styleUrl: './forget-password.css',
})
export class ForgetPassword {
  step: ResetStep = 'reset';
  codeSent = false;
  email = '';
  otp = '';
  newPassword = '';
  confirmPassword = '';
  isLoading = false;
  errorMessage = '';
  infoMessage = '';

  constructor(private authentication: Authentication) {}

  sendOtp(): void {
    if (this.isLoading) return;

    if (!this.email) {
      this.errorMessage = 'Please enter your email address.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.infoMessage = '';

    this.authentication.requestPasswordReset(this.email).subscribe({
      next: () => {
        this.codeSent = true;
        this.infoMessage = 'A reset code request was accepted. Check your email if delivery is enabled.';
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.getErrorMessage(error, 'We could not request a reset code. Please try again.');
        this.isLoading = false;
      },
    });
  }

  continueToPassword(): void {
    if (this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.infoMessage = '';

    this.authentication.verifyPasswordResetOtp(this.email, this.otp).subscribe({
      next: () => {
        this.step = 'password';
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.getErrorMessage(error, 'The code is invalid or expired. Request a new code and try again.');
        this.isLoading = false;
      },
    });
  }

  returnToReset(): void {
    this.errorMessage = '';
    this.infoMessage = '';
    this.step = 'reset';
  }

  resetPassword(): void {
    if (this.isLoading) return;

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'The passwords do not match.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.infoMessage = '';

    this.authentication.resetPassword(this.email, this.otp, this.newPassword).subscribe({
      next: () => {
        this.step = 'complete';
        this.infoMessage = 'Your password has been reset. You can now sign in with your new password.';
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.getErrorMessage(error, 'We could not reset your password. Check the code and try again.');
        this.isLoading = false;
      },
    });
  }

  private getErrorMessage(error: HttpErrorResponse, fallback: string): string {
    if (typeof error.error === 'string') return error.error;
    if (typeof error.error?.message === 'string') return error.error.message;
    return fallback;
  }
}

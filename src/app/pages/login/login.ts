
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  errorMessage = '';
  isSubmitting = false;

  loginForm = this.fb.group({
    userName: ['', Validators.required],
    password: ['', Validators.required]
  });

  onLogin(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    if (this.isSubmitting) {
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;

    const credentials = {
      userName: this.loginForm.value.userName ?? '',
      password: this.loginForm.value.password ?? ''
    };

    this.employeeService.login(credentials).subscribe({

      next: (response) => {

        this.isSubmitting = false;

        if (response.result === true) {
          this.router.navigate(['/employees']);
        } else {
          this.errorMessage =
            response.message || 'Invalid username or password.';
        }

      },

      error: (error) => {

        this.isSubmitting = false;

        this.errorMessage =
          error.error?.Message || 'Unable to login. Please try again.';

        console.error('Login API error:', error);
      }

    });
  }
}

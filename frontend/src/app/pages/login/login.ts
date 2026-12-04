
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  // Stores the user's login details
  email = '';
  password = '';

  // Displays errors and loading status
  errorMessage = '';
  isLoading = false;

  // Sends login details to the backend
  onLogin(): void {

    this.errorMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.isLoading = true;

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.isLoading = false;

        // Open the task dashboard after successful login
        this.router.navigate(['/tasks']);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message ||
          'Unable to log in. Please try again.';
      }
    });
  }
}

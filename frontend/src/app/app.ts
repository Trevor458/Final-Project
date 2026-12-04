
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  title = 'StudyFlow';

  authService = inject(AuthService);
  private router = inject(Router);

  logoutError = '';

  // Check the user's session when the website opens
  ngOnInit(): void {
    this.authService.checkSession().subscribe({
      error: () => {
        this.authService.currentUser.set(null);
      }
    });
  }

  // End the user's session
  logout(): void {
    this.logoutError = '';

    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: () => {
        this.logoutError = 'Unable to log out. Please try again.';
      }
    });
  }
}

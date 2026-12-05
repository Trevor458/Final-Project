
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

// Information about the logged-in user
interface User {
  id: string;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  // Backend authentication API
  private apiUrl = '/api/auth';

  // Stores the current logged-in user
  currentUser = signal<User | null>(null);

  // Register a new account
  register(name: string, email: string, password: string) {
    return this.http.post(
      `${this.apiUrl}/register`,
      { name, email, password },
      { withCredentials: true }
    );
  }

  // Log in an existing user
  login(email: string, password: string) {
    return this.http.post<User>(
      `${this.apiUrl}/login`,
      { email, password },
      { withCredentials: true }
    ).pipe(
      tap(user => this.currentUser.set(user))
    );
  }

  // Check if the user already has an active session
  checkSession() {
    return this.http.get<User>(
      `${this.apiUrl}/me`,
      { withCredentials: true }
    ).pipe(
      tap(user => this.currentUser.set(user))
    );
  }

  // Log out and clear the current user
  logout() {
    return this.http.post(
      `${this.apiUrl}/logout`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(() => this.currentUser.set(null))
    );
  }

  // Check whether the user is logged in
  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }
}

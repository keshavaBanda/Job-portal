import { Injectable, signal } from '@angular/core';
import { User } from './auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly mockEmail = 'user@thesis.com';
  private readonly mockPassword = 'ABC@123';

  private readonly _currentUser = signal<User | null>(null);

  readonly currentUser = this._currentUser.asReadonly();

  readonly isAuthenticated = signal(false);

  login(email: string, password: string): boolean {

    const isValid =
      email === this.mockEmail &&
      password === this.mockPassword;

    if (!isValid) {
      return false;
    }

    this._currentUser.set({
      email,
      name: 'Thesis User'
    });

    this.isAuthenticated.set(true);

    return true;
  }

  logout(): void {
    this._currentUser.set(null);
    this.isAuthenticated.set(false);
  }
}
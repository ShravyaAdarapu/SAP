import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { User, RegisteredUser } from '../models/user.model';

const STORAGE_KEY_USERS = 'dashboard_users';
const STORAGE_KEY_SESSION = 'dashboard_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(this.loadSession());
  private users = this.loadUsers();

  isLoggedIn = computed(() => this.currentUser() !== null);
  user = computed(() => this.currentUser());

  constructor(private router: Router) {}

  private loadSession(): User | null {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SESSION);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return { ...data, createdAt: new Date(data.createdAt) };
    } catch {
      return null;
    }
  }

  private loadUsers(): RegisteredUser[] {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USERS);
      if (!raw) return [];
      const list = JSON.parse(raw);
      return list.map((u: RegisteredUser & { createdAt: string }) => ({
        ...u,
        createdAt: new Date(u.createdAt),
      }));
    } catch {
      return [];
    }
  }

  private saveUsers(): void {
    try {
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(this.users));
    } catch {}
  }

  private saveSession(user: User | null): void {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY_SESSION);
      }
    } catch {}
    this.currentUser.set(user);
  }

  register(email: string, password: string, name: string): { success: boolean; error?: string } {
    const normalizedEmail = email.trim().toLowerCase();
    if (this.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    if (!password || password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }
    const id = crypto.randomUUID?.() ?? `user-${Date.now()}`;
    const newUser: RegisteredUser = {
      id,
      email: normalizedEmail,
      name: (name || email).trim() || normalizedEmail,
      password,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    this.saveUsers();
    const { password: _, ...sessionUser } = newUser;
    this.saveSession(sessionUser);
    return { success: true };
  }

  login(email: string, password: string): { success: boolean; error?: string } {
    const normalizedEmail = email.trim().toLowerCase();
    const user = this.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!user || user.password !== password) {
      return { success: false, error: 'Invalid email or password.' };
    }
    const { password: _, ...sessionUser } = user;
    this.saveSession(sessionUser);
    return { success: true };
  }

  logout(): void {
    this.saveSession(null);
    this.router.navigate(['/login']);
  }
}

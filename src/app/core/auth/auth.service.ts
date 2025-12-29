import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from '../storage/storage.service';

export interface AuthUser {
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly tokenKey = 'auth_token';
  private readonly userKey = 'auth_user';

  private token: string | null = null;
  private userSubject = new BehaviorSubject<AuthUser | null>(null);

  user$ = this.userSubject.asObservable();

  constructor(private storageService: StorageService) {}

  async initialize(): Promise<void> {
    this.token = await this.storageService.get<string>(this.tokenKey);
    const storedUser = await this.storageService.get<AuthUser>(this.userKey);
    if (storedUser) {
      this.userSubject.next(storedUser);
    }
  }

  async login(email: string, password: string): Promise<boolean> {
    if (!email || !password) {
      return false;
    }

    const fakeToken = `demo-token-${Date.now()}`;
    const user: AuthUser = {
      name: 'Ionic User',
      email,
    };

    this.token = fakeToken;
    this.userSubject.next(user);
    await this.storageService.set(this.tokenKey, fakeToken);
    await this.storageService.set(this.userKey, user);
    return true;
  }

  async logout(): Promise<void> {
    this.token = null;
    this.userSubject.next(null);
    await this.storageService.remove(this.tokenKey);
    await this.storageService.remove(this.userKey);
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  getToken(): string | null {
    return this.token;
  }
}

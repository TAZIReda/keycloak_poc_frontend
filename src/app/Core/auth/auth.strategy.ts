import { Observable } from 'rxjs';
import { AuthToken } from './models/auth-token.model';
import { User } from './models/user.model';
import { HttpRequest } from '@angular/common/http';

export abstract class AuthStrategy {
  abstract login(username: string, password: string): Observable<AuthToken>;
  abstract logout(): Observable<void>;
  abstract refreshToken(): Observable<AuthToken>;
  abstract getCurrentUser(): Observable<User | null>;
  abstract isAuthenticated(): Observable<boolean>;
  abstract addAuthHeader(request: HttpRequest<any>): HttpRequest<any>;
  abstract saveCredentials(credentials: { username: string; password: string }): void;
  abstract getCredentials(): { username: string; password: string } | null;
  abstract clearCredentials(): void;
  abstract saveToken(token: string): void;
  abstract getToken(): string | null;
  abstract clearToken(): void;
}
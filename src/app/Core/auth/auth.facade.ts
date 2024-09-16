// src/app/auth/auth.facade.ts
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from './models/user.model';
import { AuthToken } from './models/auth-token.model';
import { AuthStrategy } from './auth.strategy';
import { HttpRequest } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class AuthFacade {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    currentUser$ = this.currentUserSubject.asObservable();

    private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
    isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

    constructor(private authStrategy: AuthStrategy) {
        this.checkAuthStatus();
    }

    login(username: string, password: string): Observable<AuthToken> {
        return this.authStrategy
            .login(username, password)
            .pipe(tap(() => this.checkAuthStatus()));
    }

    logout(): Observable<void> {
        return this.authStrategy.logout().pipe(
            tap(() => {
                this.currentUserSubject.next(null);
                this.isAuthenticatedSubject.next(false);
            })
        );
    }

    refreshToken(): Observable<AuthToken> {
        return this.authStrategy.refreshToken();
    }

    private checkAuthStatus() {
        this.authStrategy.isAuthenticated().subscribe((isAuthenticated) => {
            this.isAuthenticatedSubject.next(isAuthenticated);
            if (isAuthenticated) {
                this.authStrategy.getCurrentUser().subscribe((user) => {
                    this.currentUserSubject.next(user);
                });
            }
        });
    }

    saveCredentials(credentials: { username: string; password: string }): void {
        this.authStrategy.saveCredentials(credentials);
    }

    getCredentials(): { username: string; password: string } | null {
        return this.authStrategy.getCredentials();
    }

    clearCredentials(): void {
        this.authStrategy.clearCredentials();
    }

    saveToken(token: string): void {
        this.authStrategy.saveToken(token);
    }

    getToken(): string | null {
        return this.authStrategy.getToken();
    }

    clearToken(): void {
        this.authStrategy.clearToken();
    }

    addAuthHeader(request: HttpRequest<any>): HttpRequest<any> {
        return this.authStrategy.addAuthHeader(request);
    }
}

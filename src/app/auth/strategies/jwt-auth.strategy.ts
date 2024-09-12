import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { AuthStrategy } from '../../core/auth/auth.strategy';
import { AuthToken } from '../../core/auth/models/auth-token.model';
import { User } from '../../core/auth/models/user.model';

@Injectable({
    providedIn: 'root',
})
export class JwtAuthStrategy extends AuthStrategy {
    constructor(private http: HttpClient) {
        super();
    }

    login(username: string, password: string): Observable<AuthToken> {
        console.log('login using JWT strategy');
        console.log(username, password);
        return this.http
            .post<AuthToken>('/api/login', { username, password })
            .pipe(
                tap((token) =>
                    localStorage.setItem('auth_token', token.accessToken)
                )
            );
    }

    logout(): Observable<void> {
        localStorage.removeItem('auth_token');
        return of(void 0);
    }

    refreshToken(): Observable<AuthToken> {
        return this.http.post<AuthToken>('/api/refresh-token', {});
    }

    getCurrentUser(): Observable<User | null> {
        return this.http.get<User>('/api/me');
    }

    isAuthenticated(): Observable<boolean> {
        const token = localStorage.getItem('auth_token');
        return of(!!token);
    }

    addAuthHeader(request: HttpRequest<any>): HttpRequest<any> {
        const token = localStorage.getItem('jwtToken');
        if (token) {
            return request.clone({
                setHeaders: {
                    Authorization: `Bearer ${token}`,
                },
            });
        }
        return request;
    }
}

import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';
import { KeycloakService } from 'keycloak-angular';
import { AuthToken } from '../../core/auth/models/auth-token.model';
import { User } from '../../core/auth/models/user.model';
import { AuthStrategy } from '../../core/auth/auth.strategy';
import { HttpRequest } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class KeycloakAuthStrategy extends AuthStrategy {
    constructor(private keycloakService: KeycloakService) {
        super();
    }

    login(username: string, password: string): Observable<AuthToken> {
        console.log('login using Keycloak strategy');
        console.log(username, password);
        return from(this.keycloakService.login()).pipe(
            map(() => ({
                accessToken:
                    this.keycloakService.getKeycloakInstance().token ?? '',
                refreshToken:
                    this.keycloakService.getKeycloakInstance().refreshToken ??
                    '',
                expiresIn: 300, // example value
            }))
        );
    }

    logout(): Observable<void> {
        return from(this.keycloakService.logout());
    }

    refreshToken(): Observable<AuthToken> {
        return from(this.keycloakService.updateToken(-1)).pipe(
            map(() => ({
                accessToken:
                    this.keycloakService.getKeycloakInstance().token ?? '',
                refreshToken:
                    this.keycloakService.getKeycloakInstance().refreshToken ??
                    '',
                expiresIn: 300, // example value
            }))
        );
    }

    getCurrentUser(): Observable<User | null> {
        return from(this.keycloakService.loadUserProfile()).pipe(
            map((profile) => ({
                id: profile.id ?? '',
                username: profile.username ?? '',
                email: profile.email ?? '',
                roles: this.keycloakService.getUserRoles(),
            }))
        );
    }

    isAuthenticated(): Observable<boolean> {
        return from(Promise.resolve(this.keycloakService.isLoggedIn()));
    }

    addAuthHeader(request: HttpRequest<any>): HttpRequest<any> {
        const token = this.keycloakService.getToken();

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

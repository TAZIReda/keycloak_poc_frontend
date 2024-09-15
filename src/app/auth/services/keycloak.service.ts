// app/auth/services/keycloak.service.ts
import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { Observable, from } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class KeycloakCustomService {
    constructor(private keycloakService: KeycloakService) {}

    getUserRoles(): string[] {
        return this.keycloakService.getUserRoles();
    }

    getToken(): Observable<string> {
        return from(this.keycloakService.getToken());
    }

    updateToken(minValidity: number = 5): Observable<boolean> {
        return from(this.keycloakService.updateToken(minValidity));
    }

    loadUserProfile(): Observable<Keycloak.KeycloakProfile> {
        return from(this.keycloakService.loadUserProfile());
    }

    isTokenExpired(): boolean {
        return this.keycloakService.isTokenExpired();
    }

    getUsername(): string | undefined {
        return this.keycloakService.getUsername();
    }

    clearToken(): void {
        this.keycloakService.clearToken();
    }
}

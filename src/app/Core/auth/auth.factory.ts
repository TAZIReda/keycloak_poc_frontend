import { Injectable, Inject, Injector } from '@angular/core';
import { JwtAuthStrategy } from '../../auth/strategies/jwt-auth.strategy';
import { KeycloakAuthStrategy } from '../../auth/strategies/keycloak-auth.strategy';
import { AuthStrategy } from './auth.strategy';
import { HttpClient } from '@angular/common/http';
import { KeycloakService } from 'keycloak-angular';

@Injectable({
    providedIn: 'root',
})
export class AuthFactory {
    constructor(private injector: Injector) {}

    createAuthStrategy(type: 'jwt' | 'keycloak'): AuthStrategy {
        switch (type) {
            case 'jwt':
                return new JwtAuthStrategy(this.injector.get(HttpClient));
            case 'keycloak':
                return new KeycloakAuthStrategy(
                    this.injector.get(KeycloakService)
                );
            default:
                throw new Error('Invalid auth strategy type');
        }
    }
}

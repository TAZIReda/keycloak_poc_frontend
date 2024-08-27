import { Injectable } from '@angular/core';
import { TokenService } from './token.service';
import { CredentialsService } from './credentials.service';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    constructor(
        private tokenService: TokenService,
        private credentialsService: CredentialsService
    ) {}

    login(username: string, password: string): boolean {
        console.log(username, password);
        if (username === 'admin' && password === 'admin') {
            this.tokenService.saveToken('mock-token');
            this.credentialsService.saveCredentials({ username, password });
            return true;
        }
        return false;
    }

    logout(): void {
        this.tokenService.clearToken();
        this.credentialsService.clearCredentials();
    }

    isAuthenticated(): boolean {
        return !!this.tokenService.getToken();
    }
}

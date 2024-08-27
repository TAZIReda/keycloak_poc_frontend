import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class CredentialsService {
    private credentialsKey = 'user_credentials';

    saveCredentials(credentials: { username: string; password: string }): void {
        localStorage.setItem(this.credentialsKey, JSON.stringify(credentials));
    }

    getCredentials(): { username: string; password: string } | null {
        const credentials = localStorage.getItem(this.credentialsKey);
        return credentials ? JSON.parse(credentials) : null;
    }

    clearCredentials(): void {
        localStorage.removeItem(this.credentialsKey);
    }
}

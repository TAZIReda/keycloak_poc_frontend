import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthFacade } from '../core/auth/auth.facade';

@Component({
    selector: 'app-login',
    template: `
        <form (submit)="login(username, password)">
            <input
                type="text"
                name="username"
                [(ngModel)]="username"
                placeholder="Username"
            />
            <input
                name="password"
                type="password"
                [(ngModel)]="password"
                placeholder="Password"
            />
            <button type="submit">Login</button>
        </form>
    `,
    standalone: true,
    imports: [FormsModule],
})
export class LoginComponent {
    username = '';
    password = '';

    constructor(private authFacade: AuthFacade, private router: Router) {}

    login(username: string, password: string) {
        this.authFacade.login(username, password).subscribe(
            () => {
                this.router.navigate(['/']);
            },
            (error) => {
                console.error('Login failed', error);
                alert('Login failed');
            }
        );
    }
}

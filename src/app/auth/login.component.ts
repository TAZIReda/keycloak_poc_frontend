import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../Core/auth/auth.service';
import { FormsModule } from '@angular/forms';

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

    constructor(private authService: AuthService, private router: Router) {}

    login(username: string, password: string) {
        console.log('login', this.username, this.password);
        if (this.authService.login(username, password)) {
            this.router.navigate(['/']);
        } else {
            alert('Login failed');
        }
    }
}

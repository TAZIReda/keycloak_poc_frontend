import { Component } from '@angular/core';

@Component({
    selector: 'app-header',
    template: `
        <header>
            <nav>
                <a routerLink="/">Home</a>
                <a routerLink="/features">Features</a>
                <a routerLink="/auth/login">Login</a>
            </nav>
        </header>
    `,
    styles: [
        `
            header {
                background: #333;
                color: #fff;
                padding: 1rem;
            }
            nav a {
                margin-right: 1rem;
                color: #fff;
                text-decoration: none;
            }
        `,
    ],
    standalone: true,
})
export class HeaderComponent {}

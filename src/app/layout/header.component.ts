import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-header',
    template: `
        <header>
            <nav>
                <button routerLink="/">Home</button>
                <button routerLink="/features">Features</button>
                <button routerLink="/auth/login">Login</button>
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
            nav button {
                margin-right: 1rem;
                color: #fff;
                text-decoration: none;
                border: none;
                background: none;
                cursor: pointer;
            }
        `,
    ],
    standalone: true,
    imports: [RouterLink],
})
export class HeaderComponent {}

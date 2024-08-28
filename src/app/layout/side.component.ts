import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-side',
    template: `
        <aside>
            <ul>
                <li><a routerLink="/">dashboard</a></li>
                <li><a routerLink="/features">features</a></li>
                <li><a routerLink="/users">users</a></li>
            </ul>
        </aside>
    `,
    styles: [
        `
            aside {
                width: 200px;
                height: 100vh;
                background: #f4f4f4;
                padding: 1rem;
            }
            ul {
                list-style: none;
                padding: 0;
            }
            li {
                margin-bottom: 0.5rem;
            }
            a {
                text-decoration: none;
                color: #333;
            }
        `,
    ],
    standalone: true,
    imports: [RouterLink],
})
export class SideComponent {}

import { Component } from '@angular/core';

@Component({
    selector: 'app-side',
    template: `
        <aside>
            <ul>
                <li><a routerLink="/">dashboard</a></li>
                <li><a routerLink="/features">features</a></li>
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
})
export class SideComponent {}

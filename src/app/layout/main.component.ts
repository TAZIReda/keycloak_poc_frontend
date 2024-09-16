import { RouterOutlet } from '@angular/router';
import { Component } from '@angular/core';
import { SideComponent } from './side.component';
import { HeaderComponent } from './header.component';
import { UsersTableComponent } from '../features/users/users-table.component';

@Component({
    selector: 'app-main',
    template: `
        <div class="main-container">
            <app-header></app-header>
            <div class="content">
                <app-side></app-side>
                <main>
                    <router-outlet></router-outlet>
                </main>
            </div>
        </div>
    `,
    styles: [
        `
            .main-container {
                display: flex;
                flex-direction: column;
                height: 100vh;
                background-color: var(--background);
                color: var(--text-primary);
            }
            .content {
                display: flex;
                flex: 1;
            }
            main {
                flex: 1;
                padding: 1rem;
                background-color: var(--layer);
            }
        `,
    ],
    standalone: true,
    imports: [
        HeaderComponent,
        SideComponent,
        RouterOutlet,
        UsersTableComponent,
    ],
})
export class MainComponent {}

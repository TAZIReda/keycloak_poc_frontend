import { ErrorRedirectionComponent } from './error/error-redirection.component';
import { MainComponent } from './layout/main.component';
import { LoginComponent } from './auth/login.component';
import { UsersTableComponent } from './features/users/users-table.component';
import { LayoutComponent } from './layout/page/layout.component';

export const routes = [
    {
        path: '',
        // component: MainComponent,
        component: LayoutComponent,
        children: [
            { path: 'users', component: UsersTableComponent },
            { path: 'error/:type', component: ErrorRedirectionComponent },
        ],
    },
    { path: '**', redirectTo: '/error/404' },
    { path: 'auth/login', component: LoginComponent },
];

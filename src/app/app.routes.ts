import { ErrorRedirectionComponent } from './error/error-redirection.component';
import { MainComponent } from './layout/main.component';
import { LoginComponent } from './auth/login.component';
import { UsersTableComponent } from './features/users/users-table.component';

export const routes = [
    {
        path: '',
        component: MainComponent,
        children: [{ path: 'users', component: UsersTableComponent }],
    },
    { path: 'auth/login', component: LoginComponent },
    { path: 'error/:type', component: ErrorRedirectionComponent },
    { path: '**', redirectTo: '/error/404' },
];

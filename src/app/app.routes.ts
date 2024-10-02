import { ErrorRedirectionComponent } from './error/error-redirection.component';
import { LoginComponent } from './auth/login.component';
import { UsersTableComponent } from './features/users/users-table.component';
import { LayoutComponent } from './layout/page/layout.component';
import { AuthGuard } from './core/auth/guards/auth.guard';

export const routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: 'users', component: UsersTableComponent},
            { path: 'error/:type', component: ErrorRedirectionComponent },
        ],
    },
    { path: 'auth/login', component: LoginComponent },
    { path: '**', redirectTo: '/error/404' },
];

import { ErrorRedirectionComponent } from './error/error-redirection.component';
import { LoginComponent } from './auth/login.component';
import { UsersTableComponent } from './features/users/users-table.component';
import { LayoutComponent } from './layout/page/layout.component';
import { AuthGuard } from './core/auth/guards/auth.guard';
import { RoleGuard } from './Core/auth/guards/role.guard';
import { UserDetailsComponent } from './features/users/user-details/user-details.component';

export const routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: 'users', component: UsersTableComponent,
                //  canActivate: [AuthGuard, RoleGuard],
                // data: { roles: ['admin'] }
            },
                { path: 'users/:id', component: UserDetailsComponent, 
                //     canActivate: [AuthGuard, RoleGuard],
                // data: { roles: ['editor'] }
            },
            { path: 'error/:type', component: ErrorRedirectionComponent },
        ],
    },
    { path: 'auth/login', component: LoginComponent },
    { path: '**', redirectTo: '/error/404' },
];

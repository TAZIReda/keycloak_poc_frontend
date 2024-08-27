import { provideRouter, RouterModule } from '@angular/router';
import { ErrorRedirectionComponent } from './error/error-redirection.component';
import { MainComponent } from './layout/main.component';
import { LoginComponent } from './auth/login.component';

export const routes = [
    { path: '', component: MainComponent },
    { path: 'auth/login', component: LoginComponent },
    { path: 'error/:type', component: ErrorRedirectionComponent },
    { path: '**', redirectTo: '/error/404' },
];

export const routing = RouterModule.forRoot(routes, { useHash: true });

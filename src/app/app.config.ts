import { APP_INITIALIZER, ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HTTP_INTERCEPTORS, provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { ErrorInterceptor } from './core/interceptors/error-interceptor';
import { AppConfigService } from './core/services/app-config.service';
import { AppPostAuthConfigService } from './core/services/app-post-auth-config.service';
import { AuthFactory } from './core/auth/auth.factory';
import { AuthStrategy } from './core/auth/auth.strategy';
import { KeycloakService } from 'keycloak-angular';
import { AuthFacade } from './core/auth/auth.facade';

function initializeKeycloak(keycloak: KeycloakService) {
    return () =>
        keycloak.init({
            config: {
                url: 'http://localhost:8081/',
                realm: '',
                clientId: '',
            },
            initOptions: {
                redirectUri: 'http://localhost:4200',
            },
            enableBearerInterceptor: true,
            bearerPrefix: 'Bearer',
        });
}

export const appConfig: ApplicationConfig = {
    providers: [
        provideHttpClient(),
        provideRouter(routes),
        KeycloakService,
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
        // {
        //     provide: APP_INITIALIZER,
        //     useFactory: initializeKeycloak,
        //     multi: true,
        //     deps: [KeycloakService],
        // },
        {
            provide: AuthStrategy,
            useFactory: (authFactory: AuthFactory) =>
                authFactory.createAuthStrategy('keycloak'),
            deps: [AuthFactory],
        },
        {
            provide: APP_INITIALIZER,
            useFactory: (configService: AppConfigService) => () =>
                configService.loadConfig(),
            deps: [AppConfigService],
            multi: true,
        },
        {
            provide: APP_INITIALIZER,
            useFactory:
                (postAuthConfigService: AppPostAuthConfigService) => () =>
                    postAuthConfigService.configure(),
            deps: [AppPostAuthConfigService],
            multi: true,
        },
        AuthFacade,
    ],
};

import { APP_INITIALIZER, ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HTTP_INTERCEPTORS, provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { ErrorInterceptor } from './core/interceptors/error-interceptor';
import { AppConfigService } from './core/services/app-config.service';
import { AppPostAuthConfigService } from './core/services/app-post-auth-config.service';

export const appConfig: ApplicationConfig = {
    providers: [
        provideHttpClient(),
        provideRouter(routes),
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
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
    ],
};

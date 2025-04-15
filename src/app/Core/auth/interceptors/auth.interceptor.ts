import {
    HttpInterceptorFn,
    HttpRequest,
    HttpHandlerFn,
    HttpEvent,
    HttpErrorResponse,
  } from '@angular/common/http';
  import { inject } from '@angular/core';
  import { Observable, throwError, from, of } from 'rxjs';
  import { catchError, switchMap, mergeMap, map, take } from 'rxjs/operators';
  import { Router } from '@angular/router';
  import { AuthFacade } from '../auth.facade';
  import { AuthStrategy } from '../auth.strategy';
  import { KeycloakAuthStrategy } from '../../../auth/strategies/keycloak-auth.strategy';
  import { KeycloakService } from 'keycloak-angular';
  
  export const authInterceptor: HttpInterceptorFn = (
    req: HttpRequest<unknown>,
    next: HttpHandlerFn
  ): Observable<HttpEvent<unknown>> => {
    const authStrategy = inject(AuthStrategy);
    const keycloakService = inject(KeycloakService);
    const authFacade = inject(AuthFacade);
    const router = inject(Router);
  
    return getToken(authStrategy, keycloakService, authFacade).pipe(
      mergeMap((token) => {
        if (token) {
          req = req.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`,
            },
          });
        }
        return next(req).pipe(
          catchError((error: HttpErrorResponse) => {
            if (error.status === 401 || error.status === 0) {
              return handleUnauthorizedError(
                req,
                next,
                authFacade,
                router,
                authStrategy,
                keycloakService
              );
            }
            return throwError(() => error);
          })
        );
      })
    );
  };
  
  const getToken = (
    authStrategy: AuthStrategy,
    keycloakService: KeycloakService,
    authFacade: AuthFacade
  ): Observable<string | null> => {
    if (authStrategy instanceof KeycloakAuthStrategy) {
      return authFacade.isAuthenticated$.pipe(
        take(1),
        mergeMap((isAuthenticated) => {
          if (keycloakService.isLoggedIn()) {
            return from(keycloakService.getToken()).pipe(
              map((token) => {
                return token;
              })
            );
          } else {
            // Redirect to Keycloak login page
            // keycloakService.login();
            return of(null);
          }
        })
      );
    } else {
      const token = localStorage.getItem('auth_token');
      return of(token);
    }
  };
  
  const handleUnauthorizedError = (
    request: HttpRequest<unknown>,
    next: HttpHandlerFn,
    authFacade: AuthFacade,
    router: Router,
    authStrategy: AuthStrategy,
    keycloakService: KeycloakService
  ): Observable<HttpEvent<unknown>> => {
    if (authStrategy instanceof KeycloakAuthStrategy) {
      return from(keycloakService.updateToken(20)).pipe(
        mergeMap(() => getToken(authStrategy, keycloakService, authFacade)),
        mergeMap((token) => {
          
          if (token) {
            request = request.clone({
              setHeaders: {
                Authorization: `Bearer ${token}`,
              },
            });
            return next(request);
          } else {
            throw new Error('Failed to refresh token');
          }
        }),
        catchError((error) => {
          // Redirect to Keycloak login page
          keycloakService.login();
          return throwError(() => new Error('Authentication failed'));
        })
      );
    } else {
      return authFacade.refreshToken().pipe(
        switchMap(() => {
          request = authFacade.addAuthHeader(request);
          return next(request);
        }),
        catchError(() => {
          router.navigate(['/auth/login']);
          return throwError(() => new Error('Authentication failed'));
        })
      );
    }
  };
  
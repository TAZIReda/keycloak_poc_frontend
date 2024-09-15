import { Injectable } from '@angular/core';
import {
    HttpInterceptor,
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthFacade } from '../auth.facade';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(private authFacade: AuthFacade, private router: Router) {}

    intercept(
        request: HttpRequest<any>,
        next: HttpHandler
    ): Observable<HttpEvent<any>> {
        // Add auth header
        request = this.authFacade.addAuthHeader(request);

        return next.handle(request).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401) {
                    return this.handleUnauthorizedError(request, next);
                }
                return throwError(() => error);
            })
        );
    }

    private handleUnauthorizedError(
        request: HttpRequest<any>,
        next: HttpHandler
    ): Observable<HttpEvent<any>> {
        return this.authFacade.refreshToken().pipe(
            switchMap(() => {
                request = this.authFacade.addAuthHeader(request);
                return next.handle(request);
            }),
            catchError(() => {
                this.router.navigate(['/login']);
                return throwError(() => new Error('Authentication failed'));
            })
        );
    }
}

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
import { AuthStrategy } from '../auth.strategy';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(private authStrategy: AuthStrategy, private router: Router) {}

    intercept(
        request: HttpRequest<any>,
        next: HttpHandler
    ): Observable<HttpEvent<any>> {
        // Add auth header
        request = this.authStrategy.addAuthHeader(request);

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
        return this.authStrategy.refreshToken().pipe(
            switchMap(() => {
                request = this.authStrategy.addAuthHeader(request);
                return next.handle(request);
            }),
            catchError(() => {
                this.router.navigate(['/login']);
                return throwError(() => new Error('Authentication failed'));
            })
        );
    }
}

import { Injectable } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    RouterStateSnapshot,
    UrlTree,
    Router,
} from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthFacade } from '../auth.facade';

@Injectable({
    providedIn: 'root',
})
export class AuthGuard {
    constructor(private authFacade: AuthFacade, private router: Router) {}

    canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ):
        | Observable<boolean | UrlTree>
        | Promise<boolean | UrlTree>
        | boolean
        | UrlTree {
        return this.authFacade.isAuthenticated$.pipe(
            map((isAuthenticated) => {
                console.log("🚀 ~ AuthGuard ~ map ~ isAuthenticated:", isAuthenticated)
                if (isAuthenticated) {
                    return true;
                } else {
                    // return this.router.createUrlTree(['/auth/login']);
                    return true
                }
            })
        );
    }
}

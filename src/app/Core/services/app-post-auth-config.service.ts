import { Inject, Injectable } from '@angular/core';
import { AppLayoutService } from './app-layout.service';
import {
    sideNavigationMenu,
    topNavigationMenu,
} from '../models/menu-item.model';

import { BehaviorSubject } from 'rxjs';
import Utils from '../utils/utils';

@Injectable({
    providedIn: 'root',
})
export class AppPostAuthConfigService {
    private appConfiguredSubject$ = new BehaviorSubject<boolean>(false);
    public appConfigured = this.appConfiguredSubject$.asObservable();

    constructor(
        @Inject(AppLayoutService) private appLayoutService: AppLayoutService
    ) {}

    configure(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            try {
                this.appConfiguredSubject$.next(false);

                this.appLayoutService.setCustomTopNavigationMenu(
                    topNavigationMenu
                );
                this.appLayoutService.setSideNavigationMenu(sideNavigationMenu);

                this.appConfiguredSubject$.next(true);
                resolve(true);
            } catch (error) {
                console.error('Error during post-auth configuration:', error);
                this.appConfiguredSubject$.next(false);
                reject(error);
            }
        });
    }

    get appConfiguredSubject(): BehaviorSubject<boolean> {
        return this.appConfiguredSubject$;
    }

    isAppConfigured(): boolean {
        return Utils.clone(this.appConfiguredSubject$.value);
    }
}

import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';
import { NavigationEnd, Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AppLayoutService {
    private sideNavigationMenu: BehaviorSubject<MenuItem[]> =
        new BehaviorSubject<MenuItem[]>([]);
    public sideNavigationMenuDisabled: Observable<boolean>;
    public sideNavigationMenuExpanded = new BehaviorSubject(false);

    private sideNavigationMenuDisableSubject = new BehaviorSubject(false);

    private topNavigationMenu: BehaviorSubject<MenuItem[]> =
        new BehaviorSubject<MenuItem[]>([]);
    private routeNavigationMenu: MenuItem[];
    private customTopNavigationMenu = false;

    private contextLabelVisibilitySbj = new BehaviorSubject(false);
    public contextLabelVisibility = this.contextLabelVisibilitySbj.asObservable();
    private contextLabelValueSbj = new BehaviorSubject('Context');
    public contextLabelValue = this.contextLabelValueSbj.asObservable();


    constructor(private router: Router) {
        this.observeRouterNavigation();
        this.sideNavigationMenuDisabled =
            this.sideNavigationMenuDisableSubject.asObservable();
    }

    //#region top navigation menu
    observeTopNavigationMenu(): Observable<MenuItem[]> {
        return this.topNavigationMenu.asObservable();
    }

    setCustomTopNavigationMenu(menu: MenuItem[]) {
        this.customTopNavigationMenu = true;
        this.topNavigationMenu.next(menu);
    }

    unsetCustomTopNavigationMenu() {
        this.customTopNavigationMenu = false;
        this.topNavigationMenu.next(this.routeNavigationMenu);
    }
    //#endregion

    //#region side navigation menu
    setSideNavigationMenu(menu: MenuItem[]) {
        this.sideNavigationMenu.next(menu);
    }

    observeSideNavigationMenu(): Observable<MenuItem[]> {
        return this.sideNavigationMenu.asObservable();
    }

    expandSideNavigationMenu(): void {
        this.sideNavigationMenuExpanded.next(true);
    }

    closeSideNavigationMenu(): void {
        this.sideNavigationMenuExpanded.next(false);
    }

    enableSideNavigationMenu(): void {
        this.sideNavigationMenuDisableSubject.next(false);
    }

    disableSideNavigationMenu(): void {
        this.sideNavigationMenuDisableSubject.next(true);
    }

    setContextLabelVisibility(visibility): void {
        this.contextLabelVisibilitySbj.next(visibility);
    }

    setContextLabelValue(value): void {
        this.contextLabelValueSbj.next(value);
    }

    //#endregion

    private observeRouterNavigation() {
        this.router.events.subscribe((e) => {
            if (e instanceof NavigationEnd) {
                this.onNavigationEnd(e.urlAfterRedirects);
            }
        });
    }

    private onNavigationEnd(url: string) {
        const sideNavigationMenuItem = this.sideNavigationMenu
            .asObservable()
            .subscribe((s) =>
                s.find(
                    (i) =>
                        i.topNavigationMenu &&
                        i.route &&
                        url.startsWith(`/${i.route.join('/')}`)
                )
            );
    }
}

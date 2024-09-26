import { Component, OnInit } from '@angular/core';
import { NavigationItem } from '../../../core/models/navigation-item.model';
import { AppLayoutService } from '../../../core/services/app-layout.service';
import { Router } from '@angular/router';
import { SideNavModule } from 'ui-components-lib';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-layout-sidenav',
    templateUrl: './layout-sidenav.component.html',
    styleUrls: ['./layout-sidenav.component.scss'],
    standalone: true,
    imports: [SideNavModule, CommonModule],
})
export class LayoutSideNavComponent implements OnInit {
    expanded = true;
    sideNavigationEnabled: boolean;
    contextLabelVisible = true;
    contextLabelText = 'Edit me';

    private _navigationItems: NavigationItem[];
    constructor(
        private appLayoutService: AppLayoutService,
        public router: Router
    ) {
        appLayoutService.sideNavigationMenuDisabled.subscribe(
            (val) => (this.sideNavigationEnabled = !val)
        );

        appLayoutService.observeSideNavigationMenu().subscribe(
            (val) =>
                (this._navigationItems = val.map((i) => {
                    return i.items && i.items.length > 0
                        ? {
                              type: 'menu',
                              title: i.text,
                              icon: i.icon,
                              route: i.route,
                              routeExtras: i.routeExtras,
                              menuItems: i.items.map((j) => {
                                  return {
                                      icon: j.icon,
                                      content: j.text,
                                      route: j.route,
                                      routeExtras: j.routeExtras,
                                      href: `/${j.route?.join('/')}`,
                                  };
                              }),
                          }
                        : {
                              type: 'item',
                              content: i.text,
                              icon: i.icon,
                              route: i.route,
                              routeExtras: i.routeExtras,
                              href: `/${i.route?.join('/')}`,
                          };
                }))
        );
    }

    ngOnInit() {}

    get navigationItems(): NavigationItem[] {
        return this._navigationItems;
    }

    toggleContextLabel() {
        this.contextLabelVisible = !this.contextLabelVisible;
    }

    editContextLabel(newText: Event) {
        if (newText.target) {
            this.contextLabelText = (newText.target as HTMLInputElement).value;
        }
    }
}

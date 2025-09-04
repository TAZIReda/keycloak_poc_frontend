import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    Inject,
    OnInit,
    ViewContainerRef,
} from '@angular/core';
import { AppLayoutService } from '../../core/services/app-layout.service';
import { Router, RouterOutlet } from '@angular/router';
import { AppPostAuthConfigService } from '../../core/services/app-post-auth-config.service';
import { NavigationItem } from '../../core/models/navigation-item.model';
import { LayoutSideNavComponent } from '../components/layout-sidenav/layout-sidenav.component';
import { LayoutHeaderComponent } from '../components/layout-header/layout-header.component';
import { CommonModule } from '@angular/common';
import { InlineLoadingModule, NotificationModule, NotificationService, PlaceholderModule } from 'ui-components-lib';

@Component({
    selector: 'app-layout',
    templateUrl: './layout.component.html',
    styleUrls: ['./layout.component.scss'],
    standalone: true,
    imports: [
        LayoutHeaderComponent,
        LayoutSideNavComponent,
        RouterOutlet,
        CommonModule,
        PlaceholderModule,
        InlineLoadingModule,
        NotificationModule

    ],
    //changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent implements OnInit {
    sideNavigationExpanded: boolean = true;
    sideNavigationEnabled: boolean;

    private _navigationItems: NavigationItem[];

    loading = true;

    constructor(
        private appLayoutService: AppLayoutService,
        private appPostAuthConfigService: AppPostAuthConfigService,
        public router: Router,
        private cdRef: ChangeDetectorRef,
                protected notificationService: NotificationService,
        private viewContainer: ViewContainerRef,
    ) {
        appPostAuthConfigService.appConfiguredSubject.subscribe(
            (appConfigured) => {
                this.loading = !appConfigured;
            }
        );
        this.notificationService.viewContainer = viewContainer;
    }

    ngOnInit() {
        this.appLayoutService.sideNavigationMenuDisabled.subscribe((val) => {
            this.sideNavigationEnabled = !val;
            //this.cdRef.detectChanges();
        });

        this.appLayoutService.observeSideNavigationMenu().subscribe(
            (val) =>
                (this._navigationItems = val.map((i) => {
                    return i.items && i.items.length > 0
                        ? {
                              type: 'menu',
                              title: i.text,
                              icon: i.icon,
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

    ngAfterContentChecked(): void {
        this.cdRef.detectChanges();
    }

    get navigationItems(): NavigationItem[] {
        return this._navigationItems;
    }

    toogle(e: any) {
        if (e) {
            this.appLayoutService.expandSideNavigationMenu();
        } else {
            this.appLayoutService.closeSideNavigationMenu();
        }
    }
}

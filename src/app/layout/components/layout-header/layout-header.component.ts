import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { AppLayoutService } from '../../../core/services/app-layout.service';
import { name } from '../../../../../package.json';
import { HeaderModule, PanelModule } from 'ui-components-lib';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';
import { AuthFacade } from '../../../core/auth/auth.facade';

@Component({
    selector: 'app-layout-header',
    templateUrl: './layout-header.component.html',
    styleUrls: ['./layout-header.component.scss'],
    standalone: true,
    imports: [HeaderModule, PanelModule, CommonModule],
})
export class LayoutHeaderComponent implements OnInit {
    title = name;
    prefixTitle = '';
    /**
     * Emits when the action has been clicked.
     */
    @Output() selected = new EventEmitter<boolean>();

    topNavigationMenu: {
        route: string[];
        text: string;
        href: string;
        icon: string;
        items?: { route: string[]; text: string; href: string }[];
    }[] = [];

    constructor(
        appLayoutService: AppLayoutService,
        public router: Router,
        private themeService: ThemeService,
        public authFacade: AuthFacade
    ) {
        appLayoutService.observeTopNavigationMenu().subscribe((menu) => {
            this.topNavigationMenu = menu
                ? menu.map((i) => this.formateItem(i))
                : [];
        });
    }

    ngOnInit() {}

    private formateItem(i: any): {
        route: string[];
        text: string;
        href: string;
        icon: string;
        items?: { route: string[]; text: string; href: string }[];
    } {
        const href = i.route ? `/${i.route.join('/')}` : i.href;
    
        let items: { route: string[]; text: string; href: string }[] = []; // Initialize items with an empty array
        if (i.items) {
            items = i.items.map((j: any) => this.formateItem(j));
        }
        return {
            text: i.text,
            route: i.route,
            href,
            icon: i.icon,
            items,
        };
    }

    onMessageHeaderActionClick(active) {
        console.log('onMessageHeaderActionClick', active);
    }

    onNotificationHeaderActionClick(active) {
        console.log('onNotificationHeaderActionClick', active);
    }

    onUserProfileHeaderActionClick(active) {
        console.log('onMessageHeaderActionClick', active);
    }

    setTheme(event: Event): void {
        const select = event.target as HTMLSelectElement;
        if (
            select &&
            select.value &&
            ['light', 'dark', 'starter'].includes(select.value)
        ) {
            this.themeService.setTheme(
                select.value as 'light' | 'dark' | 'starter'
            );
        }
    }

    logout() {
        this.authFacade.logout().subscribe(() => {
            // Handle post-logout actions if needed
        });
    }
}

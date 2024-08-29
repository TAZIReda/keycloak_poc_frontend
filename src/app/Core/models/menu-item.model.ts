export interface MenuItem {
    // id: string;
    // beginGroup?: boolean;
    // closeMenuClick?: boolean;
    disabled?: boolean;
    icon?: string;
    items?: MenuItem[];
    selectable?: boolean;
    selected?: boolean;
    // template?: string;
    text: string;
    visible?: boolean;
    route?: any[];
    routeExtras?: any;
    hasAllAuthorities?: any[];
    hasAnyAuthorities?: any[];

    topNavigationMenu?: MenuItem[];
}

export const sideNavigationMenu: MenuItem[] = [
    {
        text: 'Rout A',
        route: ['route-a'],
    },
    {
        text: 'Rout B',
        route: ['route-b'],
    },

    {
        text: 'Rout C',
        items: [
            {
                text: 'Rout C - 1',
                route: ['route-c-1'],
            },
        ],
    },
];

export const topNavigationMenu: MenuItem[] = [
    {
        text: 'Apps',
        route: ['apps'],
    },
    {
        text: 'Profiles',
        route: ['profiles'],
    },
];

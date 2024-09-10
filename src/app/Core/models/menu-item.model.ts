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
        text: 'Apps',
        route: ['/'],
    },
    {
        text: 'Tests',
        route: ['/'],
    },
    {
        text: 'Users',
        route: ['users'],
    },

    // {
    //     text: 'Rout C',
    //     items: [
    //         {
    //             text: 'Rout C - 1',
    //             route: ['route-c-1'],
    //         },
    //     ],
    // },
];

export const topNavigationMenu: MenuItem[] = [
    {
        text: 'Home',
        route: ['/'],
    },
    {
        text: 'Dashboards',
        route: ['/'],
    },
];

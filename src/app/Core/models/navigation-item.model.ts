export interface NavigationItem {
    type: 'menu' | 'item';
    title?: string;
    href?: string;
    trigger?: 'click' | 'mouseover';
    route?: any[];
    routeExtras?: any[];
    content?: string;
    // menuItems?: HeaderItemInterface[];
    menuItems?: {
        icon: string | undefined;
        content: string;
        route: any[] | undefined;
        routeExtras: any;
        href: string;
    }[];
    active?: boolean;
    expanded?: boolean;
}

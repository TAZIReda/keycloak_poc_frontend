export interface AppConfigModel {
    appConfig: {
        appInformation: AppInformation;
        apiServer: {
            basePath: string;
        };
        apiPaths: ApiPaths;
        componentsDefaultOptions: ComponentsDefaultOptions;
    }
}

export interface AppInformation {
    name: string;
    version: string;
}

export interface ApiPaths {
    userApi: {
        basePath: string;
        pathVariable: string;
        allUsers: {
            path: string;
        };
    };
}

export interface ComponentsDefaultOptions {
    paginationOptions: {
        page: string;
        size: string;
        sort: string;
        pageBaseIndex: number;
    };
    timer: {
        interval: number;
    };
}

import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { AppConfigService } from './app-config.service';

export enum apiPathsExtended {
    // analytics
    USERS = 'USERS',
}
@Injectable({
    providedIn: 'root',
})
export class ApiProviderService {
    constructor(private appConfigService: AppConfigService) {}

    getApiPath(
        apiName: any,
        pathVariableValue?: string,
        pathVariableValue2?: string
    ) {
        switch (apiName) {
            case apiPathsExtended.USERS: {
                return (
                    this.getRealtimeApiPath() +
                    this.appConfigService.getConfigValue(
                        'appConfig.apiPaths.usersApi.basePath'
                    ) +
                    this.appConfigService.getConfigValue(
                        'appConfig.apiPaths.usersApi.allUsers.path'
                    )
                );
            }
        }
    }
    getRealtimeApiPath() {
        return this.appConfigService.getConfigValue(
            'appConfig.apiServer.basePath'
        );
    }
}

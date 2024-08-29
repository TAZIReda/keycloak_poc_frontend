// src/app/Core/services/app-config-service.ts
import { Injectable } from '@angular/core';
import { AppConfigModel } from '../models/app-config.model';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AppConfigService {
    //loadConfig : json config loaded
    private config: AppConfigModel;

    constructor(private http: HttpClient) {}

    loadConfig(): Observable<void> {
        return this.http.get<any>('assets/config/env-config/env-config.json').pipe(
            map((envConfig) => {
                this.config = {...envConfig };
            })
        );
    }

    getConfig(): AppConfigModel {
        return this.config;
    }

    setConfig(newConfig: Partial<AppConfigModel>): void {
        this.config = { ...this.config, ...newConfig };
    }

    getConfigValue<Key extends keyof AppConfigModel>(
        key: Key
    ): AppConfigModel[Key] {
        // take hierarchy in consideration
        return this.config[key];
    }
}

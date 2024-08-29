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
        return this.http
            .get<any>('assets/config/app-config/app-config.json')
            .pipe(
                map((appConfig) => {
                    console.log(appConfig);
                    this.config = { ...appConfig };
                })
            );
    }

    getConfig(): AppConfigModel {
        return this.config;
    }

    setConfig(newConfig: Partial<AppConfigModel>): void {
        this.config = { ...this.config, ...newConfig };
    }

    getConfigValue(path: string): any {
        if (!path) {
            return undefined;
        }

        const keys = path.split('.');
        let value: any = this.config;

        for (const key of keys) {
            if (value === null || typeof value !== 'object') {
                return undefined;
            }
            value = value[key];
            if (value === undefined) {
                return undefined;
            }
        }

        return value;
    }
}

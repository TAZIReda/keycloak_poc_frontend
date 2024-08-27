// src/app/Core/services/app-config-service.ts
import { Injectable } from '@angular/core';
import { AppConfigModel } from '../models/app-config.model';

@Injectable({
    providedIn: 'root',
})
export class AppConfigService {
    private config: AppConfigModel = {
        apiUrl: 'https://api.example.com',
        apiKey: 'API_KEY',
    };

    getConfig(): AppConfigModel {
        return this.config;
    }

    setConfig(newConfig: Partial<AppConfigModel>): void {
        this.config = { ...this.config, ...newConfig };
    }

    getConfigValue<Key extends keyof AppConfigModel>(
        key: Key
    ): AppConfigModel[Key] {
        return this.config[key];
    }
}

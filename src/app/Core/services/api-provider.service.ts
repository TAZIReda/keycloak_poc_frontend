import { Injectable } from '@angular/core';
import { APIService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class APIProviderService {
    constructor(private apiService: APIService) {}

    fetchUserProfile(userId: string): Observable<any> {
        return this.apiService.get(`users/${userId}`);
    }

    updateUserProfile(userId: string, data: any): Observable<any> {
        return this.apiService.put(`users/${userId}`, data);
    }

    deleteUserAccount(userId: string): Observable<any> {
        return this.apiService.delete(`users/${userId}`);
    }
}

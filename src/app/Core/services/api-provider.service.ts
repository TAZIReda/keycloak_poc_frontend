import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class APIProviderService {
    constructor(private apiService: ApiService) {}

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

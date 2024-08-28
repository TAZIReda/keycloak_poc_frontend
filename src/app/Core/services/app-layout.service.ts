import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AppLayoutService {
    private sidebarVisible = new BehaviorSubject<boolean>(false);
    sidebarVisible$ = this.sidebarVisible.asObservable();

    toggleSidebar(): void {
        this.sidebarVisible.next(!this.sidebarVisible.value);
    }

    setSidebarVisibility(visible: boolean): void {
        this.sidebarVisible.next(visible);
    }
}

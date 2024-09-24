import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class ThemeService {
    private themeSubject = new BehaviorSubject<'light' | 'dark' | 'starter'>('light');
    theme$ = this.themeSubject.asObservable();

    constructor() {
        const savedTheme = localStorage.getItem('theme') as
            | 'light'
            | 'dark'
            | 'starter'
            | null;
        if (savedTheme) {
            this.setTheme(savedTheme);
        }
    }

    setTheme(theme: 'light' | 'dark' | 'starter') {
        document.documentElement.setAttribute('theme', theme);
        localStorage.setItem('theme', theme);
        this.themeSubject.next(theme);
    }

    toggleTheme() {
        const currentTheme = this.themeSubject.getValue();
        const newTheme = currentTheme === 'light' ? 'dark' : currentTheme === 'dark' ? 'starter' : 'light';
        this.setTheme(newTheme);
    }
}

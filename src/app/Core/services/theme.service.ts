import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class ThemeService {
    private themeSubject = new BehaviorSubject<'light' | 'dark'>('light');
    theme$ = this.themeSubject.asObservable();

    constructor() {
        const savedTheme = localStorage.getItem('theme') as
            | 'light'
            | 'dark'
            | null;
        if (savedTheme) {
            this.setTheme(savedTheme);
        }
    }

    setTheme(theme: 'light' | 'dark') {
        document.documentElement.setAttribute('theme', theme);
        localStorage.setItem('theme', theme);
        this.themeSubject.next(theme);
    }

    toggleTheme() {
        const currentTheme = this.themeSubject.getValue();
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
}

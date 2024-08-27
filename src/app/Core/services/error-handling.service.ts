import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlingService {

  constructor(private router: Router) {}

  handleError(error: HttpErrorResponse): void {
    console.error('Error occurred:', error);

    if (error.status === 404) {
      this.router.navigate(['/error/404']);
    } else if (error.status === 500) {
      this.router.navigate(['/error/500']);
    } else {
      this.router.navigate(['/error/general']);
    }
  }
}

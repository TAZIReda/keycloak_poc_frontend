import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
    selector: 'app-error-redirection',
    template: `
        <div class="error-container">
            <h1>{{ errorTitle }}</h1>
            <p>{{ errorMessage }}</p>
            <a routerLink="/">Go back to home</a>
        </div>
    `,
    styles: [
        `
            .error-container {
                text-align: center;
                padding: 2rem;
            }
            h1 {
                font-size: 2rem;
                color: #e74c3c;
            }
            p {
                font-size: 1.2rem;
            }
        `,
    ],
    standalone: true,
    imports: [RouterLink],
})
export class ErrorRedirectionComponent {
    errorTitle: string;
    errorMessage: string;

    constructor(private route: ActivatedRoute) {
        const errorType = this.route.snapshot.paramMap.get('type');
        switch (errorType) {
            case '404':
                this.errorTitle = 'Page Not Found';
                this.errorMessage =
                    'Sorry, the page you are looking for does not exist.';
                break;
            case '500':
                this.errorTitle = 'Internal Server Error';
                this.errorMessage = 'Oops! Something went wrong on our end.';
                break;
            default:
                this.errorTitle = 'An Error Occurred';
                this.errorMessage =
                    'We encountered an unexpected error. Please try again later.';
                break;
        }
    }
}

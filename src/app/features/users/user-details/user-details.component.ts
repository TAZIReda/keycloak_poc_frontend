import { Component } from '@angular/core';
import { FormControlConfig, NFormsModule } from 'ui-components-lib';
import { MockService } from '../mock.service';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-user-details',
    standalone: true,
    imports: [NFormsModule],
    templateUrl: './user-details.component.html',
    styleUrl: './user-details.component.scss',
})
export class UserDetailsComponent {
    controls: FormControlConfig[] = [
        {
            type: 'text',
            name: 'username',
            label: 'Username',
        },
        {
            type: 'text',
            name: 'firstName',
            label: 'First Name',
        },
        {
            type: 'text',
            name: 'lastName',
            label: 'Last Name',
        },
        {
            type: 'text',
            name: 'email',
            label: 'Email Address',
        },
        {
            type: 'text',
            name: 'role',
            label: 'Role',
        },
    ];

    userDetails: any;

    constructor(
        private userService: MockService,
        private router: ActivatedRoute
    ) {
        this.router.params.subscribe((params) => {
            const id = params['id'];
            this.userService.getUserById(id).subscribe((data) => {
                this.userDetails = data;
            });
        });
    }

    ngOnInit(): void {}

    cancel() {}
    saveUserDetails() {}
}

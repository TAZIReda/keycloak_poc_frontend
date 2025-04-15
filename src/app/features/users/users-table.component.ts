import { Component, TemplateRef, ViewChild } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import {
    TableItem,
    TableModel,
    TableModule,
    DialogModule,
    NFormsModule,
    ModalModule,
    PaginationModule,
    PageHeaderModule,
    TableHeaderItem,
    
} from 'ui-components-lib';
import { PaginationProperties } from 'ui-components-lib/lib/components/table/table.component';
import { MockService } from './mock.service';
import { Router } from '@angular/router';

// Use the imported functions/variables as needed

@Component({
    selector: 'app-users-table',
    standalone: true,
    templateUrl: './users-table.component.html',
    imports: [
        TableModule,
        DialogModule,
        NFormsModule,
        ModalModule,
        PaginationModule,
        PageHeaderModule
    ],
})
export class UsersTableComponent {
    size = 'md';
    showSelectionColumn = true;
    striped = false;
    noData = false;
    sortable = true;
    isDataGrid = true;
    showFilter = true;
    allowAdding = false;
    allowUpdating = true;
    allowDeleting = true;
    stickyHeader = false;
    skeleton = false;
    allowExportSelectedData = true;
    exportEnabled = false;
    model = new TableModel();

    enablePagination = true;
    paginationProperties: PaginationProperties = {
        pageLength: 12,
    };

    filter1 = '';

    breadcrumbItems = [
        { content: 'Home', route: ['/'] }
    ]
    constructor(private userService:  MockService, private route: Router) {}

    title = 'Users table';
    @ViewChild('filter') filter: TemplateRef<any> | undefined;
    @ViewChild('filterableHeaderTemplate')
    protected filterableHeaderTemplate: TemplateRef<any> | undefined;
    @ViewChild('paginationTableItemTemplate')
    protected paginationTableItemTemplate: TemplateRef<any> | undefined;

    async ngOnInit() {
        const myHeaders = [
            new TableHeaderItem({
              data: 'Username',
              dataType: 'string',
            }),
            new TableHeaderItem({
              data: 'Email',
              dataType: 'boolean',
            }),
            new TableHeaderItem({
              data: 'First Name',
              dataType: 'string',
            }),
            new TableHeaderItem({
              data: 'Last Name',
              dataType: 'string',
            }),
     
          ];
      
          this.model.initializeHeaders(myHeaders);
        this.userService.getUsers().subscribe((data) => {
            this.model.data = data.map((user) => 
                [
                new TableItem( { data:user.username}),
                new TableItem( { data:user.email}),
                new TableItem( { data:user.firstName}),
                new TableItem( { data:user.lastName})
            ]
            );

 
          });
    }

    onRowClick(index: number) {
        this.route.navigate(['/users', index+1]);
    }

}

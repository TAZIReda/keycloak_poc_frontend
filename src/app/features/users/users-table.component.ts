import {
    apiPathsExtended,
    ApiProviderService,
} from './../../core/services/api-provider.service';
import { DataSource, CustomStore } from 'data-lib';
import { Component, TemplateRef, ViewChild } from '@angular/core';
import {
    TableItem,
    TableModel,
    TableModule,
    DialogModule,
    NFormsModule,
    ModalModule,
    PaginationModule,
    PageHeaderModule,
    
} from 'ui-components-lib';
import { PaginationProperties } from 'ui-components-lib/lib/components/table/table.component';
import { lastValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../core/services/api.service';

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
    constructor(
        private httpClient: HttpClient,
        private apiProviderService: ApiProviderService,
        private apiService: ApiService
    ) {}

    dataSource: DataSource;

    title = 'Users table';
    @ViewChild('filter') filter: TemplateRef<any> | undefined;
    @ViewChild('filterableHeaderTemplate')
    protected filterableHeaderTemplate: TemplateRef<any> | undefined;
    @ViewChild('paginationTableItemTemplate')
    protected paginationTableItemTemplate: TemplateRef<any> | undefined;

    async ngOnInit() {
        const postsApiPath = this.apiProviderService.getApiPath(
            apiPathsExtended.USERS
        );
        const customStore = new CustomStore({
            // these are example of crud operations that can be done on the model using custom store

            load: (loadOptions: any = {}) => {
                let basicUrl = postsApiPath;
                if (Object.keys(loadOptions).length === 0) {
                    return this.apiService
                        .get(basicUrl)
                        .toPromise()
                        .then((data) => {
                            return data.body;
                        })
                        .catch((error) => {
                            console.error('error: ', error);
                        });
                    // return lastValueFrom(this.httpClient.get(basicUrl));
                }
                if (
                    loadOptions.remoteOperations?.paging &&
                    loadOptions.params
                ) {
                    const page = loadOptions.params.pagination?.pageIndex;
                    const pageSize =
                        loadOptions.params.pagination?.pageSize || 10;
                    basicUrl += `?_page=${page}&_limit=${pageSize}`;
                }
                console.log(basicUrl);
                if (
                    loadOptions.remoteOperations?.filtering &&
                    loadOptions.params &&
                    loadOptions.params.filtering?.filters.length > 0
                ) {
                    //construct filter from filter object and add it to the url
                    const filters = loadOptions.params.filtering?.filters;

                    // usage example of filters list:
                    // construct a concatinated string from the filterObject ( this is needs to be a custom function that will do the concatination )
                    let filterString = '';
                    for (let filter of filters) {
                        if (filter.filterData.operation == 'reset') continue;
                        if (
                            filter.filterData.data &&
                            filter.filterData.operation
                        ) {
                            filterString += `${filter.headerName}=${filter.filterData.data}`;
                            basicUrl += `&${filterString}`;
                        }
                    }
                    console.log(basicUrl);
                }

                return this.apiService
                    .get(basicUrl)
                    .toPromise()
                    .then((data) => {
                        return data.body;
                    })
                    .catch((error) => {
                        console.error('error: ', error);
                    });
                // return lastValueFrom(this.httpClient.get(basicUrl));
            },
            byKey: async (key: any) => {
                return await lastValueFrom(
                    this.httpClient.get(
                        postsApiPath + '/' + encodeURIComponent(key)
                    )
                );
            },

            insert: (values: any) => {
                return lastValueFrom(
                    this.httpClient.post(postsApiPath, values)
                );
            },

            update: (values: any) => {
                // extract key from values
                // in our case the key is the 'id' field
                let key = values.id;
                return lastValueFrom(
                    this.httpClient.put(
                        postsApiPath + '/' + encodeURIComponent(key),
                        values
                    )
                );
            },

            remove: (values: any) => {
                // extract key from values
                // in our case the key is the 'id' field
                let key = values.id;
                return lastValueFrom(
                    this.httpClient.delete(`${postsApiPath}/${key}`)
                );
            },
        });
        this.dataSource = new DataSource(customStore);

        this.model.rowsSelectedChange.subscribe((event) => console.log(event));
        this.model.selectAllChange.subscribe((event) =>
            console.log(event ? 'All rows selected!' : 'All rows deselected!')
        );

        if (!this.noData && !this.skeleton) {
            this.model.dataSource = this.dataSource;
            this.model.customStore
                .load()
                .then((data: any) => {
                    // create rows TableItem[][] from JSON data
                    this.model.insertTableRowsFromJson(data);
                    // fill out header if not provided from this.model.header
                    this.model.initializeHeadersFromJson(data);
                })
                .catch((error: any) => {
                    console.log(error, 'error');
                });
        }
    }

    onRowClick(index: number) {
        console.log('Row item selected:', index);
    }

    onRowInserted(rowData: TableItem[]) {
        console.log('Row inserted successfully!', rowData);
    }

    onRowUpdated(rowData: TableItem[]) {
        console.log('Row updated successfully!', rowData);
    }

    onRowDeleted(rowIndex: number) {
        console.log('Row deleted successfully!', rowIndex);
    }
}

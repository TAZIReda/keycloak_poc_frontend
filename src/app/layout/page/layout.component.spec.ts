// import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
// import { RouterTestingModule } from '@angular/router/testing';
// import { TranslateModule } from '@ngx-translate/core';
// import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

// import { CoreModule } from '@core';
// import { AuthenticationService } from '@app/auth';
// import { MockAuthenticationService } from '@app/auth/authentication.service.mock';
// import { MockCredentialsService } from '@app/@core/auth/credentials.service.mock';

// import { I18nModule } from '@app/i18n';
// import {    LayoutComponent } from './layout.component';
// import {    LayoutHeaderComponent } from '../components/layout-header/layout-header.component';

// describe('  LayoutComponent', () => {
//     let component:  LayoutComponent;
//     let fixture: ComponentFixture<  LayoutComponent>;

//     beforeEach(waitForAsync(() => {
//         TestBed.configureTestingModule({
//             imports: [
//                 RouterTestingModule,
//                 TranslateModule.forRoot(),
//                 I18nModule,
//                 NgbModule,
//                 CoreModule,
//             ],
//             providers: [
//                 {
//                     provide: AuthenticationService,
//                     useClass: MockAuthenticationService,
//                 },
//             ],
//             declarations: [ LayoutHeaderComponent,    LayoutComponent],
//         }).compileComponents();
//     }));

//     beforeEach(() => {
//         fixture = TestBed.createComponent(  LayoutComponent);
//         component = fixture.componentInstance;
//         fixture.detectChanges();
//     });

//     it('should create', () => {
//         expect(component).toBeTruthy();
//     });
// });

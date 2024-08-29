import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { throwError } from 'rxjs/index';
import { catchError } from 'rxjs/operators';

export const httpOptions = {
    headers: new HttpHeaders({
        'Content-Type': 'application/json;charset=UTF-8',
    }),
};

@Injectable({ providedIn: 'root' })
export class ApiService {
    constructor(private http: HttpClient) {}

    get(
        path: string,
        params?: HttpParams,
        headers?: HttpHeaders,
        responseType?: string,
        errorFormatterCallback?: (args: any) => string
    ): Observable<any> {
        const options: any = {
            responseType: responseType ? responseType : 'json',
            observe: 'response',
            headers: headers !== undefined ? headers : httpOptions.headers,
        };
        if (params !== undefined) {
            options.params = params;
        }

        return this.http
            .get(`${path}`, options)
            .pipe(
                catchError((error) =>
                    this.formatErrors(error, errorFormatterCallback)
                )
            );
    }

    put(
        path: string,
        body: any,
        params?: HttpParams,
        headers?: HttpHeaders,
        errorFormatterCallback?: (args: any) => string,
        contentType?: string
    ): Observable<any> {
        const options: any = contentType
            ? { headers: new HttpHeaders({ 'Content-Type': contentType }) }
            : contentType === null
            ? {}
            : {
                  headers:
                      headers !== undefined ? headers : httpOptions.headers,
              };

        if (params !== undefined) {
            options.params = params;
        }
        return this.http
            .put(
                `${path}`,
                headers !== undefined || contentType === null
                    ? body
                    : JSON.stringify(body),
                options
            )
            .pipe(
                catchError((error) =>
                    this.formatErrors(error, errorFormatterCallback)
                )
            );
    }

    patch(
        path: string,
        body: any,
        params?: HttpParams,
        headers?: HttpHeaders,
        errorFormatterCallback?: (args: any) => string,
        contentType?: string
    ): Observable<any> {
        const options: any = contentType
            ? { headers: new HttpHeaders({ 'Content-Type': contentType }) }
            : contentType === null
            ? {}
            : {
                  headers:
                      headers !== undefined ? headers : httpOptions.headers,
              };

        if (params !== undefined) {
            options.params = params;
        }
        return this.http
            .patch(
                `${path}`,
                headers !== undefined || contentType === null
                    ? body
                    : JSON.stringify(body),
                options
            )
            .pipe(
                catchError((error) =>
                    this.formatErrors(error, errorFormatterCallback)
                )
            );
    }

    post(
        path: string,
        body: any,
        params?: HttpParams,
        headers?: HttpHeaders,
        responseType?: string,
        errorFormatterCallback?: (args: any) => string,
        contentType?: string
    ): Observable<any> {
        const options: any = contentType
            ? { headers: new HttpHeaders({ 'Content-Type': contentType }) }
            : contentType === null
            ? {}
            : {
                  headers:
                      headers !== undefined ? headers : httpOptions.headers,
                  responseType: responseType ? responseType : 'json',
              };

        if (params !== undefined) {
            options.params = params;
        }
        return this.http
            .post(
                `${path}`,
                headers !== undefined || contentType !== undefined
                    ? body
                    : JSON.stringify(body),
                options
            )
            .pipe(
                catchError((error) =>
                    this.formatErrors(error, errorFormatterCallback)
                )
            );
    }

    delete(
        path: string,
        params?: HttpParams,
        headers?: HttpHeaders,
        errorFormatterCallback?: (args: any) => string
    ): Observable<any> {
        const options: any = {
            headers: headers !== undefined ? headers : httpOptions.headers,
        };

        if (params !== undefined) {
            options.params = params;
        }

        return this.http
            .delete(`${path}`, options)
            .pipe(
                catchError((error) =>
                    this.formatErrors(error, errorFormatterCallback)
                )
            );
    }

    private formatErrors(
        error: any,
        errorFormatterCallback?: (args: any) => string
    ): Observable<any> {
        return throwError(
            errorFormatterCallback ? errorFormatterCallback(error) : error.error
        );
    }
}

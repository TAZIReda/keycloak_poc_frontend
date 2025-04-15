import { Injectable } from '@angular/core';
import { User } from '../../Core/models/users.model';
import { map, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MockService {


  constructor(private http : HttpClient) { }

  private users: User[] =  [
    { id: '1', username: 'mbenali', email: 'mbenali@dzmail.com', firstName: 'Mohamed', lastName: 'Benali', role: 'admin' },
    { id: '2', username: 'fbelkacem', email: 'fbelkacem@dzmail.com', firstName: 'Farida', lastName: 'Belkacem', role: 'user' },
    { id: '3', username: 'ycherif', email: 'ycherif@dzmail.com', firstName: 'Yacine', lastName: 'Cherif', role: 'user' },
    { id: '4', username: 'hsaadi', email: 'hsaadi@dzmail.com', firstName: 'Houda', lastName: 'Saadi', role: 'manager' },
    { id: '5', username: 'rlaouar', email: 'rlaouar@dzmail.com', firstName: 'Rachid', lastName: 'Laouar', role: 'admin' },
    { id: '6', username: 'smeddah', email: 'smeddah@dzmail.com', firstName: 'Sami', lastName: 'Meddah', role: 'user' },
    { id: '7', username: 'anekkache', email: 'anekkache@dzmail.com', firstName: 'Amina', lastName: 'Nekkache', role: 'editor' },
    { id: '8', username: 'okebir', email: 'okebir@dzmail.com', firstName: 'Omar', lastName: 'Kebir', role: 'viewer' },
    { id: '9', username: 'mlounis', email: 'mlounis@dzmail.com', firstName: 'Meriem', lastName: 'Lounis', role: 'user' },
    { id: '10', username: 'tziani', email: 'tziani@dzmail.com', firstName: 'Tarek', lastName: 'Ziani', role: 'admin' },
  ];

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('http://localhost:3000/api/users').pipe(
      map((response: any) => {  
        console.log("🚀 ~ MockService ~ map ~ response:", response)
        return response;
        // return response.map((user: any) => {
        //   return {
        //     id: user.id,
        //     username: user.username,
        //     email: user.email,
        //     firstName: user.firstName,
        //     lastName: user.lastName,
        //     role: user.role
        //     };
        //   });
      })
    );
  }

  getUserById(id: any) {
    return of(this.users.find(user => user.id === id));
  }
}

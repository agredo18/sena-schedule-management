import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials);
  }

  getAmbientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/ambientes`);
  }

  getFichas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/fichas`);
  }

  getInstructores(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/instructores`);
  }

  createInstructor(instructor: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/instructores`, instructor);
  }

  updateInstructor(id: number, instructor: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/instructores/${id}`, instructor);
  }

  deleteInstructor(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/instructores/${id}`);
  }
}

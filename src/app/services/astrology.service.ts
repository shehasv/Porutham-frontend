import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AstrologyService {
  private apiUrl = 'http://localhost:3000/api/match';

  constructor(private http: HttpClient) {}

  calculateMatch(payload: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, payload);
  }
}

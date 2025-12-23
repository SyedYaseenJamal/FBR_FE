import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  constructor(private http: HttpClient) {}

  createInvoice(payload: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}/Invoice`, payload, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }

  getInvoice(id: number): Observable<any> {
    return this.http.get(`${environment.apiUrl}/${id}`);
  }

  getAllInvoices(): Observable<any> {
    return this.http.get(environment.apiUrl);
  }

  deleteInvoice(id: number): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/${id}`);
  }
}

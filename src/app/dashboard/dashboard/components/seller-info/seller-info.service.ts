import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface Seller {
  id: number;
  name: string;
  ntn: string;
  email: string;
  businessName: string;
  address: string;
  contactNumber: string;
}

@Injectable({
  providedIn: 'root'
})
export class SellerInfoService {

  constructor(private http: HttpClient) {}

  getAllSellers(): Observable<Seller[]> {
    return this.http.get<Seller[]>(`${environment.apiUrl}/Seller`);
  }

  registerSeller(data: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}/Seller/register`, data);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface InvoiceDto {
  id: string;
  total: number;
  status: 'paid' | 'pending';
}

@Injectable({
  providedIn: 'root',
})
export class BillingApiClient {
  private readonly baseUrl = environment.billingBaseUrl;

  constructor(private http: HttpClient) {}

  listInvoices(): Observable<InvoiceDto[]> {
    return this.http.get<InvoiceDto[]>(`${this.baseUrl}/invoices`);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ReportDto {
  id: string;
  title: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class ReportsApiClient {
  private readonly baseUrl = environment.reportsBaseUrl;

  constructor(private http: HttpClient) {}

  listReports(): Observable<ReportDto[]> {
    return this.http.get<ReportDto[]>(`${this.baseUrl}/reports`);
  }
}

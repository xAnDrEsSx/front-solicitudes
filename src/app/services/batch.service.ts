import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BatchProcessDTO, BatchProcessResult, ApiResponse, RequestStatus } from '../models/request.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class BatchService {
  private apiUrl = 'http://localhost:8089/api/requests/batch';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  processOldRequests(batchProcess: BatchProcessDTO): Observable<ApiResponse<BatchProcessResult>> {
    return this.http.post<ApiResponse<BatchProcessResult>>(
      `${this.apiUrl}/process`,
      batchProcess,
      { headers: this.getHeaders() }
    );
  }
}


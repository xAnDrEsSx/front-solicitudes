import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Request, RequestDTO, ApiResponse, PaginatedResponse, RequestStatus, BatchProcessDTO, BatchProcessResult } from '../models/request.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RequestService {
  private apiUrl = 'http://localhost:8089/api/requests';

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

  createRequest(request: RequestDTO): Observable<ApiResponse<Request>> {
    return this.http.post<ApiResponse<Request>>(
      this.apiUrl,
      request,
      { headers: this.getHeaders() }
    );
  }

  updateRequest(id: string, request: RequestDTO): Observable<ApiResponse<Request>> {
    return this.http.put<ApiResponse<Request>>(
      `${this.apiUrl}/${id}`,
      request,
      { headers: this.getHeaders() }
    );
  }

  getRequestById(id: string): Observable<ApiResponse<Request>> {
    return this.http.get<ApiResponse<Request>>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }

  getRequests(filters?: {
    title?: string;
    category?: string;
    status?: RequestStatus;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortDirection?: string;
  }): Observable<PaginatedResponse<Request>> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.title) params = params.set('title', filters.title);
      if (filters.category) params = params.set('category', filters.category);
      if (filters.status) params = params.set('status', filters.status);
      if (filters.dateFrom) params = params.set('dateFrom', filters.dateFrom);
      if (filters.dateTo) params = params.set('dateTo', filters.dateTo);
      if (filters.page !== undefined) params = params.set('page', filters.page.toString());
      if (filters.size !== undefined) params = params.set('size', filters.size.toString());
      if (filters.sortBy) params = params.set('sortBy', filters.sortBy);
      if (filters.sortDirection) params = params.set('sortDirection', filters.sortDirection);
    }

    return this.http.get<PaginatedResponse<Request>>(
      this.apiUrl,
      { headers: this.getHeaders(), params }
    );
  }

  getAvailableStatuses(): Observable<ApiResponse<RequestStatus[]>> {
    return this.http.get<ApiResponse<RequestStatus[]>>(
      `${this.apiUrl}/statuses`,
      { headers: this.getHeaders() }
    );
  }

  processBatch(batchProcess: BatchProcessDTO): Observable<ApiResponse<BatchProcessResult>> {
    return this.http.post<ApiResponse<BatchProcessResult>>(
      `${this.apiUrl}/batch/process`,
      batchProcess,
      { headers: this.getHeaders() }
    );
  }
}


import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RequestService } from '../../services/request.service';
import { Request, RequestStatus, PaginationInfo } from '../../models/request.model';

@Component({
  selector: 'app-request-list',
  templateUrl: './request-list.component.html',
  styleUrls: ['./request-list.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class RequestListComponent implements OnInit {
  requests: Request[] = [];
  pagination: PaginationInfo | null = null;
  isLoading: boolean = false;
  errorMessage: string = '';

  filters = {
    title: '',
    category: '',
    status: '' as RequestStatus | '',
    dateFrom: '',
    dateTo: ''
  };

  currentPage: number = 0;
  pageSize: number = 10;
  sortBy: string = 'createdAt';
  sortDirection: string = 'DESC';

  statusOptions: RequestStatus[] = [RequestStatus.NEW, RequestStatus.IN_PROGRESS, RequestStatus.CLOSED];

  constructor(
    private requestService: RequestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRequests();
    this.loadStatuses();
  }

  loadRequests(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const filterParams: any = {
      page: this.currentPage,
      size: this.pageSize,
      sortBy: this.sortBy,
      sortDirection: this.sortDirection
    };

    if (this.filters.title) filterParams.title = this.filters.title;
    if (this.filters.category) filterParams.category = this.filters.category;
    if (this.filters.status) filterParams.status = this.filters.status;
    if (this.filters.dateFrom) filterParams.dateFrom = this.filters.dateFrom;
    if (this.filters.dateTo) filterParams.dateTo = this.filters.dateTo;

    this.requestService.getRequests(filterParams).subscribe({
      next: (response) => {
        if (response.success) {
          this.requests = response.data;
          this.pagination = response.pagination;
        } else {
          this.errorMessage = response.message || 'Error al cargar las solicitudes';
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error al cargar las solicitudes';
        this.isLoading = false;
      }
    });
  }

  loadStatuses(): void {
    this.requestService.getAvailableStatuses().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.statusOptions = response.data;
        }
      }
    });
  }

  applyFilters(): void {
    this.currentPage = 0;
    this.loadRequests();
  }

  clearFilters(): void {
    this.filters = {
      title: '',
      category: '',
      status: '',
      dateFrom: '',
      dateTo: ''
    };
    this.currentPage = 0;
    this.loadRequests();
  }

  goToPage(page: number): void {
    if (this.pagination && page >= 0 && page < this.pagination.totalPages) {
      this.currentPage = page;
      this.loadRequests();
    }
  }

  viewRequest(id: string): void {
    this.router.navigate(['/requests', id]);
  }

  createRequest(): void {
    this.router.navigate(['/requests/new']);
  }

  goToBatchProcess(): void {
    this.router.navigate(['/requests/batch']);
  }

  getStatusClass(status: RequestStatus): string {
    switch (status) {
      case RequestStatus.NEW:
        return 'badge bg-primary';
      case RequestStatus.IN_PROGRESS:
        return 'badge bg-warning text-dark';
      case RequestStatus.CLOSED:
        return 'badge bg-success';
      default:
        return 'badge bg-secondary';
    }
  }

  getStatusLabel(status: RequestStatus): string {
    switch (status) {
      case RequestStatus.NEW:
        return 'Nuevo';
      case RequestStatus.IN_PROGRESS:
        return 'En Proceso';
      case RequestStatus.CLOSED:
        return 'Cerrado';
      default:
        return status;
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}


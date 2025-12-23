import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RequestService } from '../../services/request.service';
import { Request, RequestStatus } from '../../models/request.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-request-detail',
  templateUrl: './request-detail.component.html',
  styleUrls: ['./request-detail.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class RequestDetailComponent implements OnInit {
  requestForm: FormGroup;
  request: Request | null = null;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  isEditing: boolean = false;
  statusOptions: RequestStatus[] = [RequestStatus.NEW, RequestStatus.IN_PROGRESS, RequestStatus.CLOSED];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private requestService: RequestService
  ) {
    this.requestForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: ['', [Validators.required, Validators.maxLength(1000)]],
      category: ['', [Validators.required, Validators.maxLength(100)]],
      status: [RequestStatus.NEW]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadRequest(id);
      this.loadStatuses();
    }
  }

  loadRequest(id: string): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.requestService.getRequestById(id).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.request = response.data;
          this.requestForm.patchValue({
            title: this.request.title,
            description: this.request.description,
            category: this.request.category,
            status: this.request.status
          });
        } else {
          this.errorMessage = response.message || 'Solicitud no encontrada';
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error al cargar la solicitud';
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

  enableEdit(): void {
    this.isEditing = true;
  }

  cancelEdit(): void {
    if (this.request) {
      this.requestForm.patchValue({
        title: this.request.title,
        description: this.request.description,
        category: this.request.category,
        status: this.request.status
      });
    }
    this.isEditing = false;
    this.errorMessage = '';
    this.successMessage = '';
  }

  saveChanges(): void {
    if (this.requestForm.valid && this.request) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const requestData = this.requestForm.value;

      this.requestService.updateRequest(this.request.id, requestData).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.request = response.data;
            this.successMessage = 'Solicitud actualizada exitosamente';
            this.isEditing = false;
            setTimeout(() => {
              this.successMessage = '';
            }, 3000);
          } else {
            this.errorMessage = response.message || 'Error al actualizar la solicitud';
          }
          this.isLoading = false;
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Error al actualizar la solicitud';
          this.isLoading = false;
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/requests']);
  }

  getStatusClass(status: RequestStatus): string {
    switch (status) {
      case RequestStatus.NEW:
        return 'bg-primary';
      case RequestStatus.IN_PROGRESS:
        return 'bg-warning text-dark';
      case RequestStatus.CLOSED:
        return 'bg-success';
      default:
        return 'bg-secondary';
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
      minute: '2-digit',
      second: '2-digit'
    });
  }
}


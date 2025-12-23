import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RequestService } from '../../services/request.service';
import { RequestStatus } from '../../models/request.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-request-create',
  templateUrl: './request-create.component.html',
  styleUrls: ['./request-create.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class RequestCreateComponent implements OnInit {
  requestForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  statusOptions: RequestStatus[] = [RequestStatus.NEW, RequestStatus.IN_PROGRESS, RequestStatus.CLOSED];

  constructor(
    private fb: FormBuilder,
    private requestService: RequestService,
    private router: Router
  ) {
    this.requestForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: ['', [Validators.required, Validators.maxLength(1000)]],
      category: ['', [Validators.required, Validators.maxLength(100)]],
      status: [RequestStatus.NEW]
    });
  }

  ngOnInit(): void {
    this.loadStatuses();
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

  onSubmit(): void {
    if (this.requestForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const requestData = this.requestForm.value;

      this.requestService.createRequest(requestData).subscribe({
        next: (response) => {
          if (response.success) {
            this.successMessage = 'Solicitud creada exitosamente';
            setTimeout(() => {
              this.router.navigate(['/requests']);
            }, 1500);
          } else {
            this.errorMessage = response.message || 'Error al crear la solicitud';
            this.isLoading = false;
          }
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Error al crear la solicitud';
          this.isLoading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/requests']);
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
}


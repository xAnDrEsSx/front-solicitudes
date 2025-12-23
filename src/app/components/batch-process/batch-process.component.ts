import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BatchService } from '../../services/batch.service';
import { RequestStatus, BatchProcessResult } from '../../models/request.model';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-batch-process',
  templateUrl: './batch-process.component.html',
  styleUrls: ['./batch-process.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe]
})
export class BatchProcessComponent implements OnInit {
  batchForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  result: BatchProcessResult | null = null;
  statusOptions: RequestStatus[] = [RequestStatus.NEW, RequestStatus.IN_PROGRESS, RequestStatus.CLOSED];

  constructor(
    private fb: FormBuilder,
    private batchService: BatchService,
    private router: Router
  ) {
    this.batchForm = this.fb.group({
      daysOld: [30, [Validators.required, Validators.min(1)]],
      fromStatus: [RequestStatus.NEW, [Validators.required]],
      toStatus: [RequestStatus.CLOSED, [Validators.required]]
    });
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    if (this.batchForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';
      this.result = null;

      const batchData = this.batchForm.value;

      this.batchService.processOldRequests(batchData).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.result = response.data as BatchProcessResult;
            this.successMessage = response.message || 'Procesamiento en lote completado exitosamente';
          } else {
            this.errorMessage = response.message || 'Error al procesar las solicitudes';
          }
          this.isLoading = false;
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Error al procesar las solicitudes en lote';
          this.isLoading = false;
        }
      });
    }
  }

  goBack(): void {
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


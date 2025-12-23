export enum RequestStatus {
  NEW = 'NEW',
  IN_PROGRESS = 'IN_PROGRESS',
  CLOSED = 'CLOSED'
}

export interface Request {
  id: string;
  title: string;
  description: string;
  category: string;
  status: RequestStatus;
  userId: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}

export interface RequestDTO {
  title: string;
  description: string;
  category: string;
  status?: RequestStatus;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface PaginationInfo {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination: PaginationInfo;
  timestamp: string;
}

export interface BatchProcessDTO {
  daysOld: number;
  fromStatus: RequestStatus;
  toStatus: RequestStatus;
}

export interface BatchProcessResult {
  jobId: number;
  status: string;
  startTime: string;
  endTime: string;
  processedItems: number;
  writtenItems: number;
  skippedItems: number;
}


export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  userId: string;
  username: string;
  token: string;
  tokenType: string;
  expiresIn: number;
}

export interface User {
  userId: string;
  username: string;
}


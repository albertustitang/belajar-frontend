export interface User {
  id: number;
  name: string;
  email: string;
  created_at?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  access_token: string;
  refresh_token: string;
  data: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
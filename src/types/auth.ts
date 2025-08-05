// src/types/auth.ts

// User type from our Java backend
export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  provider: 'google' | 'github';
  avatarUrl: string;
  createdAt: string;
  lastLoginAt: string;
}

// JWT token response from backend
export interface TokenResponse {
  success: boolean;
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

// Auth state for Redux
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
}

// API response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  user?: User;
  message?: string;
  error?: string;
}

// User info response from /api/frontend/user
export interface UserInfoResponse {
  authenticated: boolean;
  user?: User;
  message?: string;
}

// Dashboard data from backend
export interface DashboardData {
  welcomeMessage: string;
  userStats: {
    totalLogins: string;
    accountAge: string;
    provider: string;
  };
  quickActions: string[];
}

export interface DashboardResponse {
  success: boolean;
  data: DashboardData;
  user: {
    name: string;
    avatarUrl: string;
  };
}
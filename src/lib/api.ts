// src/lib/api.ts

import axios, { AxiosResponse } from 'axios';
import { TokenResponse, UserInfoResponse, DashboardResponse, ApiResponse, User } from '@/types/auth';

// Get API URL from environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';
const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:8080';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Token management
export const tokenManager = {
  getAccessToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('accessToken');
  },
  
  getRefreshToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('refreshToken');
  },
  
  setTokens: (accessToken: string, refreshToken: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },
  
  clearTokens: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },
  
  setUser: (user: User): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('user', JSON.stringify(user));
  },
  
  getUser: (): User | null => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = tokenManager.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      const refreshToken = tokenManager.getRefreshToken();
      if (refreshToken) {
        try {
          const response = await authApi.refreshToken(refreshToken);
          const { accessToken } = response.data;
          tokenManager.setTokens(accessToken, refreshToken);
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          // Refresh failed, clear tokens and redirect to login
          tokenManager.clearTokens();
          window.location.href = '/auth/login';
          return Promise.reject(refreshError);
        }
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API methods
export const authApi = {
  // Generate JWT token (for testing)
  generateToken: (email: string): Promise<AxiosResponse<TokenResponse>> =>
    api.post('/auth/generate-token-test', { email }),
  
  // Refresh access token
  refreshToken: (refreshToken: string): Promise<AxiosResponse<{ accessToken: string }>> =>
    api.post('/auth/refresh', { refreshToken }),
  
  // Validate token
  validateToken: (token: string): Promise<AxiosResponse<{ valid: boolean; userId?: string }>> =>
    api.post('/auth/validate', { token }),
  
  // Get current user info
  getCurrentUser: (): Promise<AxiosResponse<UserInfoResponse>> =>
    api.get('/frontend/user'),
  
  // Logout
  logout: (): Promise<AxiosResponse<ApiResponse>> =>
    api.post('/frontend/auth/logout'),
};

// Protected API methods
export const protectedApi = {
  // Get user profile
  getProfile: (): Promise<AxiosResponse<ApiResponse>> =>
    api.get('/protected/profile'),
  
  // Update user profile
  updateProfile: (data: { name?: string; username?: string }): Promise<AxiosResponse<ApiResponse>> =>
    api.put('/protected/profile', data),
  
  // Get dashboard data
  getDashboard: (): Promise<AxiosResponse<DashboardResponse>> =>
    api.get('/protected/dashboard'),
  
  // Get all users (admin)
  getAllUsers: (): Promise<AxiosResponse<ApiResponse>> =>
    api.get('/protected/admin/users'),
};

// OAuth URLs for backend
export const oauthUrls = {
  google: `${BACKEND_BASE_URL}/oauth2/authorization/google`,
  github: `${BACKEND_BASE_URL}/oauth2/authorization/github`,
};

export default api;
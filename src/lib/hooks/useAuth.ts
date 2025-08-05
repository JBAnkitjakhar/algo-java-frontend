// src/lib/hooks/useAuth.ts

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store';
import { initializeAuth, getCurrentUser, loginWithToken, logout, clearError } from '@/store/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, loading, error } = useAppSelector((state) => state.auth);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    dispatch(initializeAuth());
    
    // If we have tokens, verify them with backend
    if (isAuthenticated) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, isAuthenticated]);

  const login = async (email: string) => {
    try {
      await dispatch(loginWithToken(email)).unwrap();
      return { success: true };
    } catch (error: unknown) {
      return { success: false, error: error as string };
    }
  };

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      // Redirect to home page
      window.location.href = '/';
    } catch {
      // Even if logout fails, redirect to home
      window.location.href = '/';
    }
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    // State
    isAuthenticated,
    user,
    loading,
    error,
    
    // Actions
    login,
    logout: handleLogout,
    clearError: clearAuthError,
    refreshUserInfo: () => dispatch(getCurrentUser()),
  };
};
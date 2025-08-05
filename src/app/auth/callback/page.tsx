// src/app/auth/callback/page.tsx

'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppDispatch } from '@/store';
import { setAuthData } from '@/store/authSlice';
import { Loader2 } from 'lucide-react';

// Get API URL from environment
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const processAuthCallback = async () => {
      try {
        // Get tokens from URL parameters
        const accessToken = searchParams.get('accessToken');
        const refreshToken = searchParams.get('refreshToken');
        const error = searchParams.get('error');

        // Handle error case
        if (error) {
          console.error('OAuth error:', error);
          router.push('/?error=' + error);
          return;
        }

        // Handle success case
        if (accessToken && refreshToken) {
          // Fetch user info using the access token
          const response = await fetch(`${API_BASE_URL}/frontend/user`, {
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
          });

          if (response.ok) {
            const userResponse = await response.json();
            
            if (userResponse.authenticated && userResponse.user) {
              // Store authentication data in Redux
              dispatch(setAuthData({
                user: userResponse.user,
                accessToken,
                refreshToken,
              }));

              // Redirect to dashboard
              router.push('/dashboard');
              return;
            }
          }
        }

        // If we reach here, something went wrong
        console.error('Invalid callback parameters');
        router.push('/?error=invalid_callback');

      } catch (error) {
        console.error('Auth callback error:', error);
        router.push('/?error=callback_failed');
      }
    };

    processAuthCallback();
  }, [searchParams, router, dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Completing your login...
        </h2>
        <p className="text-gray-600">
          Please wait while we set up your account.
        </p>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Loading...
          </h2>
        </div>
      </div>
    }>
      <AuthCallbackContent />
    </Suspense>
  );
}
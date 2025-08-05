// src/app/page.tsx

'use client';

import { useAuth } from '@/lib/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { oauthUrls } from '@/lib/api';
import { Github, Chrome, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function HomePage() {
  const { isAuthenticated, user, loading } = useAuth();
  const router = useRouter();

  const handleOAuthLogin = (provider: 'google' | 'github') => {
    window.location.href = oauthUrls[provider];
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Welcome to <span className="text-blue-600">AlgoArena</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Master algorithms and data structures with our competitive programming platform
            </p>
          </div>

          {/* Authentication Section */}
          {!isAuthenticated ? (
            <div className="bg-white rounded-lg shadow-xl p-8 max-w-md mx-auto">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Get Started
              </h2>
              <p className="text-gray-600 mb-8">
                Sign in with your preferred account to access AlgoArena
              </p>
              
              <div className="space-y-4">
                <Button
                  onClick={() => handleOAuthLogin('google')}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  size="lg"
                >
                  <Chrome className="mr-2 h-5 w-5" />
                  Continue with Google
                </Button>
                
                <Button
                  onClick={() => handleOAuthLogin('github')}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                  size="lg"
                >
                  <Github className="mr-2 h-5 w-5" />
                  Continue with GitHub
                </Button>
              </div>
              
              <p className="text-sm text-gray-500 mt-6">
                By signing in, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-xl p-8 max-w-md mx-auto">
              <div className="flex items-center justify-center mb-6">
                {user?.avatarUrl && (
                  <Image
                    src={user.avatarUrl}
                    alt={user.name}
                    width={64}
                    height={64}
                    className="rounded-full mr-4"
                    priority
                  />
                )}
                <div className="text-left">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Welcome back, {user?.name}!
                  </h2>
                  <p className="text-gray-600">
                    Signed in with {user?.provider}
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <Button 
                  onClick={() => handleNavigation('/dashboard')}
                  className="w-full" 
                  size="lg"
                >
                  Go to Dashboard
                </Button>
                
                <Button 
                  onClick={() => handleNavigation('/profile')}
                  variant="outline" 
                  className="w-full" 
                  size="lg"
                >
                  View Profile
                </Button>
              </div>
            </div>
          )}

          {/* Features Section */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                🚀 Practice Problems
              </h3>
              <p className="text-gray-600">
                Solve thousands of algorithm problems from beginner to expert level
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                🏆 Competitions
              </h3>
              <p className="text-gray-600">
                Participate in weekly contests and climb the leaderboard
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                📊 Analytics
              </h3>
              <p className="text-gray-600">
                Track your progress with detailed performance analytics
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
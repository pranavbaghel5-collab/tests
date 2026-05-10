import React, { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider, signInAnonymously } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Loader2, UserCircle } from 'lucide-react';

interface SocialButtonsProps {
  isLoading: boolean;
}

export default function SocialButtons({ isLoading }: SocialButtonsProps) {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const [isGuestLoading, setIsGuestLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/popup-closed-by-user') {
        // User closed the popup, no need to show an error
        return;
      }
      alert(error.message || 'Error signing in with Google');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleGuestSignIn = async () => {
    setIsGuestLoading(true);
    try {
      await signInAnonymously(auth);
    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/operation-not-allowed' || error.code === 'auth/admin-restricted-operation') {
        alert('Anonymous sign-in must be enabled in the Firebase Console. Go to Authentication > Sign-in method > Anonymous and enable it.');
      } else {
        alert(error.message || 'Error continuing as guest');
      }
    } finally {
      setIsGuestLoading(false);
    }
  };

  const isDisabled = isLoading || isGoogleLoading || isGuestLoading;

  return (
    <div className="mt-6">
      <div className="relative flex items-center justify-center my-6">
        <div className="absolute border-t border-slate-200 dark:border-slate-700/60 w-full transition-colors" />
        <span className="bg-white/80 dark:bg-slate-900/60 px-4 text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider relative z-10 transition-colors">
          Or continue with
        </span>
      </div>
      
      <div className="flex gap-3 flex-col sm:flex-row">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isDisabled}
          className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGoogleLoading ? (
            <Loader2 size={20} className="animate-spin text-primary-600 dark:text-primary-400" />
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          )}
          <span className="font-medium text-sm">Google</span>
        </button>

        <button
          type="button"
          onClick={handleGuestSignIn}
          disabled={isDisabled}
          className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 hover:shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGuestLoading ? (
            <Loader2 size={20} className="animate-spin text-primary-600 dark:text-primary-400" />
          ) : (
            <UserCircle size={20} className="text-slate-600 dark:text-slate-300" />
          )}
          <span className="font-medium text-sm">Guest</span>
        </button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowLeft, Loader2, KeyRound } from 'lucide-react';
import Input from './Input';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface ForgotPasswordFormProps {
  onSwitch: () => void;
  key?: string;
}

export default function ForgotPasswordForm({ onSwitch }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);
    setSuccess(false);

    if (!email.trim()) {
      setError('Email is required');
      return;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email format');
      return;
    }

    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess(true);
    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/user-not-found') {
        // For security reasons, you might want to show a generic success message even if the user doesn't exist.
        // But for a better UX, let's keep it clear here.
        setError('No account found with this email.');
      } else {
        setError(error.message || 'Failed to send reset email. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full flex flex-col"
    >
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30">
            <KeyRound className="text-white" size={24} />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors">Reset Password</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 transition-colors">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-50/50 dark:bg-green-900/30 backdrop-blur-sm border border-green-200 dark:border-green-800/50 text-green-700 dark:text-green-300 rounded-2xl text-sm font-medium animate-in fade-in slide-in-from-top-2 text-center transition-colors">
          Password reset link sent! Check your inbox.
        </div>
      )}

      {error && !success && (
        <div className="mb-6 p-4 bg-red-50/50 dark:bg-red-900/30 backdrop-blur-sm border border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-300 rounded-2xl text-sm font-medium animate-in fade-in slide-in-from-top-2 text-center transition-colors">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-1">
        <Input
          label="Email Address"
          type="email"
          placeholder="jimbei@warlord.com"
          icon={<Mail size={20} />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading || success}
        />

        <button
          type="submit"
          disabled={isLoading || success}
          className="relative w-full bg-primary-600 hover:bg-primary-700 text-white rounded-2xl py-3.5 font-semibold text-base transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary-500/25 overflow-hidden group mt-4"
        >
          {/* Subtle hover gradient inside physical button */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          
          <div className="flex items-center justify-center gap-2">
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <span>Send Reset Link</span>
            )}
          </div>
        </button>
      </form>

      <div className="mt-8">
        <button
          type="button"
          onClick={onSwitch}
          className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Login
        </button>
      </div>
    </motion.div>
  );
}

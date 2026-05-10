import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Loader2, Plane, Navigation, AlertCircle } from 'lucide-react';
import Input from './Input';
import SocialButtons from './SocialButtons';
import { signInWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface LoginFormProps {
  onSwitch: () => void;
  onForgot: () => void;
  key?: string;
}

export default function LoginForm({ onSwitch, onForgot }: LoginFormProps) {
  const [formData, setFormData] = useState({ email: '', password: '', rememberMe: false });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [verificationNeeded, setVerificationNeeded] = useState(false);
  const [resendStatus, setResendStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Simple and clean Form Validation using JS
  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};
    let isValid = true;

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email format';
      isValid = false;
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setVerificationNeeded(false);
    setResendStatus('idle');
    
    if (validateForm()) {
      setIsLoading(true);
      try {
        const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
        const user = userCredential.user;

        // Check if user verified their email
        if (!user.emailVerified) {
          setVerificationNeeded(true);
          // Don't fully log them in if email is unverified (in a real app you might sign them out here)
          // await auth.signOut();
          setIsLoading(false);
          return;
        }

        alert(`Successfully Logged In! Welcome back, ${user.displayName || user.email}!`);
      } catch (error: any) {
        console.error("Login error:", error);
        
        if (error.code === 'auth/invalid-credential') {
          setErrors({ email: 'Invalid email or password.' });
        } else if (error.code === 'auth/user-not-found') {
          setErrors({ email: 'No account found with this email.' });
        } else if (error.code === 'auth/wrong-password') {
          setErrors({ password: 'Incorrect password.' });
        } else {
          setErrors({ email: error.message || 'Error signing in. Please try again.' });
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleResendEmail = async () => {
    if (!auth.currentUser) return;
    
    setResendStatus('loading');
    try {
      await sendEmailVerification(auth.currentUser);
      setResendStatus('success');
    } catch (error) {
      console.error("Failed to resend verification:", error);
      setResendStatus('error');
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
            <Plane className="text-white" size={24} />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors">Welcome back</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 transition-colors">Enter your details to access your trips.</p>
      </div>

      {verificationNeeded && (
        <div className="mb-6 bg-amber-50/80 dark:bg-amber-900/30 backdrop-blur-sm border border-amber-200 dark:border-amber-800/50 rounded-2xl p-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex gap-3">
            <AlertCircle className="text-amber-600 dark:text-amber-400 shrink-0" size={20} />
            <div className="flex flex-col">
              <h3 className="text-amber-800 dark:text-amber-200 font-semibold text-sm">Email Verification Required</h3>
              <p className="text-amber-700 dark:text-amber-300 text-sm mt-1 mb-2">
                Please verify your email address to access your account. Check your inbox for the verification link.
              </p>
              
              <button 
                type="button"
                onClick={handleResendEmail}
                disabled={resendStatus === 'loading' || resendStatus === 'success'}
                className="self-start text-xs font-semibold text-amber-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 bg-amber-100 dark:bg-amber-900/80 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
              >
                {resendStatus === 'idle' && 'Resend Verification Email'}
                {resendStatus === 'loading' && 'Sending...'}
                {resendStatus === 'success' && 'Email Sent! Check your inbox.'}
                {resendStatus === 'error' && 'Failed to send. Try again.'}
              </button>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-1">
        <Input
          label="Email Address"
          type="email"
          placeholder="jimbei@warlord.com"
          icon={<Mail size={20} />}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          disabled={isLoading}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          icon={<Lock size={20} />}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
          disabled={isLoading}
        />

        <div className="flex items-center justify-between mt-2 mb-6">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 dark:bg-slate-800 text-primary-600 focus:ring-primary-500 transition-colors cursor-pointer"
              checked={formData.rememberMe}
              onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
              disabled={isLoading}
            />
            <span className="text-sm text-slate-600 dark:text-slate-400 font-medium group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors">
              Remember me
            </span>
          </label>
          <button 
            type="button" 
            onClick={onForgot} 
            className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="relative w-full bg-primary-600 hover:bg-primary-700 text-white rounded-2xl py-3.5 font-semibold text-base transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary-500/25 overflow-hidden group"
        >
          {/* Subtle hover gradient inside physical button */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          
          <div className="flex items-center justify-center gap-2">
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <Navigation size={18} className="rotate-90 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </div>
        </button>
      </form>

      <SocialButtons isLoading={isLoading} />

      <p className="text-center mt-8 text-sm text-slate-600 dark:text-slate-400 font-medium transition-colors">
        Don't have an account?{' '}
        <button
          onClick={onSwitch}
          disabled={isLoading}
          className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors disabled:opacity-50"
        >
          Sign Up
        </button>
      </p>
    </motion.div>
  );
}

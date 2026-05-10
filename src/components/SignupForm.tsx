import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, Loader2, Compass, ArrowRight } from 'lucide-react';
import Input from './Input';
import SocialButtons from './SocialButtons';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface SignupFormProps {
  onSwitch: () => void;
  key?: string;
}

export default function SignupForm({ onSwitch }: SignupFormProps) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Complete Form Validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required';
      isValid = false;
    }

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

    // Confirm Password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm your password';
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');
    
    if (validateForm()) {
      setIsLoading(true);
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        
        // Update user profile with name
        await updateProfile(userCredential.user, {
          displayName: formData.name
        });

        // Send Email Verification
        await sendEmailVerification(userCredential.user);
        
        setSuccessMessage('Account created! Please check your email inbox to verify your account before logging in.');
        
        // Clear form
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      } catch (error: any) {
        console.error("Signup error:", error);
        
        // Handle Firebase specific errors
        if (error.code === 'auth/email-already-in-use') {
          setErrors({ email: 'This email is already registered. Try logging in.' });
        } else if (error.code === 'auth/weak-password') {
          setErrors({ password: 'Password is too weak. Please use a stronger password.' });
        } else {
          setErrors({ email: error.message || 'Failed to create account. Please try again.' });
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full flex flex-col"
    >
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Compass className="text-white animate-spin-slow duration-[10000ms]" size={24} />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors">Start Your Journey</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 transition-colors">Create an account to plan your next adventure.</p>
      </div>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-50/50 dark:bg-green-900/30 backdrop-blur-sm border border-green-200 dark:border-green-800/50 text-green-700 dark:text-green-300 rounded-2xl text-sm font-medium animate-in fade-in slide-in-from-top-2 text-center transition-colors">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-1">
        <Input
          label="Full Name"
          type="text"
          placeholder="Amelia Earhart"
          icon={<User size={20} />}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
          disabled={isLoading}
        />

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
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
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={20} />}
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="relative w-full bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-2xl py-3.5 font-semibold text-base transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-slate-900/25 dark:shadow-slate-900/40 overflow-hidden group mt-4"
        >
          {/* Subtle hover gradient inside physical button */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          
          <div className="flex items-center justify-center gap-2">
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Sign Up</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </div>
        </button>
      </form>

      <SocialButtons isLoading={isLoading} />

      <p className="text-center mt-8 text-sm text-slate-600 dark:text-slate-400 font-medium transition-colors">
        Already have an account?{' '}
        <button
          onClick={onSwitch}
          disabled={isLoading}
          className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors disabled:opacity-50"
        >
          Log In
        </button>
      </p>
    </motion.div>
  );
}

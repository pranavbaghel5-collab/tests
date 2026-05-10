import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import Dashboard from './components/Dashboard';
import GlossyBackground from './components/GlossyBackground';
import ThemeToggle from './components/ThemeToggle';
import { useAuth } from './lib/useAuth';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const { user, loading } = useAuth();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors duration-500">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
      </div>
    );
  }

  // If user is authenticated and verified (or anonymous), show the cloud-connected dashboard
  if (user && (user.emailVerified || user.isAnonymous)) {
    return (
      <>
        <ThemeToggle isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
        <Dashboard />
      </>
    );
  }

  return (
    <div className="min-h-screen w-full flex bg-slate-50 dark:bg-[#070b19] transition-colors duration-1000 overflow-hidden relative">
      
      <GlossyBackground />
      <ThemeToggle isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />

      {/* Main Content Area */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row items-center justify-center lg:justify-between px-4 sm:px-12 lg:px-24">
        
        {/* Left Side: Branding / Quote (Hidden on smaller screens to emphasize the form) */}
        <div className="hidden lg:flex w-1/2 flex-col gap-6 text-slate-900 dark:text-white py-12 pr-12 transition-colors duration-700">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-xl bg-white/50 dark:bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/60 dark:border-white/20 shadow-lg">
                <svg className="w-6 h-6 text-primary-600 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
             </div>
             <h1 className="text-4xl font-bold tracking-tight">Traveloop</h1>
          </div>
          
          <div className="mt-12 max-w-lg space-y-4">
            <h2 className="text-5xl font-extrabold leading-[1.1] tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-white dark:to-blue-200">
              Discover the world, <br /> seamlessly.
            </h2>
            <p className="text-lg text-slate-600 dark:text-blue-100/90 leading-relaxed font-medium max-w-md">
              Plan, manage, and explore your upcoming trips all in one unified, intelligent platform designed for modern nomads.
            </p>
          </div>
          
          <div className="mt-auto">
             <div className="flex gap-4">
                <div className="w-16 h-1 bg-primary-600/30 dark:bg-white/30 rounded-full" />
                <div className="w-4 h-1 bg-primary-400/30 dark:bg-white/30 rounded-full" />
             </div>
             <p className="text-sm font-medium mt-4 text-slate-500 dark:text-white/70">© 2026 Hackathon Travelers Inc.</p>
          </div>
        </div>

        {/* Right Side: Auth Form Container with Glassmorphism */}
        <div className="w-full max-w-md lg:max-w-[480px]">
          {/* Mobile title (Only visible on small screens) */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8 text-slate-900 dark:text-white transition-colors duration-700">
             <div className="w-10 h-10 rounded-xl bg-white/50 dark:bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/60 dark:border-white/20 shadow-sm">
               <svg className="w-5 h-5 text-primary-600 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
               </svg>
             </div>
             <h1 className="text-2xl font-bold tracking-tight">Traveloop</h1>
          </div>

          <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl px-6 py-10 sm:px-10 sm:py-12 shadow-[0_8px_40px_rgba(0,0,0,0.08)] dark:shadow-blue-900/10 rounded-[2.5rem] border border-white/80 dark:border-slate-700/50 relative overflow-hidden transition-colors duration-700">
            {/* Subtle inner top highlight */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white dark:via-slate-500 to-transparent opacity-80" />
            
            {/* Form Transitions */}
            <AnimatePresence mode="wait">
              {authMode === 'login' && (
                <LoginForm key="login" onSwitch={() => setAuthMode('signup')} onForgot={() => setAuthMode('forgot')} />
              )}
              {authMode === 'signup' && (
                <SignupForm key="signup" onSwitch={() => setAuthMode('login')} />
              )}
              {authMode === 'forgot' && (
                <ForgotPasswordForm key="forgot" onSwitch={() => setAuthMode('login')} />
              )}
            </AnimatePresence>
          </div>
        </div>
        
      </div>
    </div>
  );
}

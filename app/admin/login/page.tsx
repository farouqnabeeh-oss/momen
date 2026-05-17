'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Film, Lock, Mail, Loader2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check if session already exists, and redirect to dashboard immediately
  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        router.push('/admin/dashboard');
        router.refresh();
      }
    };
    checkUser();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      console.log('Attempting sign in with email:', email);
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        console.error('Supabase Auth error:', authError);
        setError(authError.message);
        setIsLoading(false);
        return;
      }

      if (data?.user) {
        console.log('Sign in successful. Redirecting to dashboard...');
        router.push('/admin/dashboard');
        router.refresh();
      } else {
        console.warn('Sign in completed but no user object was returned.');
        setError('Login completed, but no authorized user profile was returned.');
        setIsLoading(false);
      }
    } catch (err: any) {
      console.error('Sign in exception thrown:', err);
      setError(err?.message || 'An unexpected error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col justify-center items-center px-6 relative overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      {/* Back to Home Button */}
      <motion.a
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 font-mono text-[10px] tracking-widest text-foreground/50 hover:text-gold transition-colors duration-300 uppercase py-2"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Site</span>
      </motion.a>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-dark-gray border border-gold/15 p-8 md:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative z-10 flex flex-col gap-8"
      >
        {/* Branding header */}
        <div className="text-center flex flex-col items-center">
          <div className="p-3 border border-gold/20 bg-dark-gray/60 mb-5 text-gold">
            <Film className="w-6 h-6 animate-pulse" />
          </div>
          <h1 className="font-serif text-3xl text-foreground font-light tracking-wide uppercase">
            Admin Portal
          </h1>
          <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase mt-1">
            Access Control Panel
          </span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          
          {/* Error Message Box */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/25 p-4 text-red-500 font-sans text-xs tracking-wide font-light text-center"
            >
              {error}
            </motion.div>
          )}

          {/* Email Row */}
          <div className="flex flex-col gap-2">
            <label className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                suppressHydrationWarning
                className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3.5 pl-11 text-xs tracking-wide text-foreground placeholder-foreground/20 rounded-none outline-none transition-colors"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
            </div>
          </div>

          {/* Password Row */}
          <div className="flex flex-col gap-2">
            <label className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase">
              Security Credentials
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                suppressHydrationWarning
                className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3.5 pl-11 text-xs tracking-wide text-foreground placeholder-foreground/20 rounded-none outline-none transition-colors"
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 flex items-center justify-center gap-3.5 bg-gold hover:bg-gold-hover disabled:bg-gold/40 disabled:cursor-not-allowed text-background font-mono text-xs tracking-[0.2em] uppercase font-bold py-4 transition-all duration-300 border border-gold"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-background" />
                <span>Authorizing...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>
      </motion.div>
    </main>
  );
}

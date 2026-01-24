"use client";

import React, { useState } from 'react';
import { useAuth } from '@/components/AuthContext';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
    const { signInWithGoogle } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        // Email login logic will be finalized once the admin user is seeded
        alert('Email login is currently being configured. Please use Google Sign-in for the preview!');
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-violet-100/50 rounded-full blur-3xl animate-pulse delay-1000" />

            <div className="w-full max-w-md relative z-10">
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-slate-100 overflow-hidden transform transition-all duration-500 hover:shadow-indigo-200/50">
                    <div className="p-8 pt-12 text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-3xl shadow-lg shadow-indigo-200 mb-6 transform transition-transform hover:rotate-12 duration-300">
                            <span className="text-3xl font-bold text-white uppercase italic">A</span>
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
                        <p className="text-slate-500 mt-2 font-medium">ABCD School of Bollywood Dashboard</p>
                    </div>

                    <div className="px-8 pb-12">
                        {error && (
                            <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl text-sm font-semibold animate-in fade-in slide-in-from-top-2">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleEmailLogin} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder:text-slate-300"
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder:text-slate-300"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <Loader2 className="animate-spin" size={20} />
                                ) : (
                                    <>
                                        Sign In
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="my-8 flex items-center gap-4">
                            <div className="flex-1 h-px bg-slate-100" />
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">or continue with</span>
                            <div className="flex-1 h-px bg-slate-100" />
                        </div>

                        <button
                            onClick={signInWithGoogle}
                            className="w-full py-4 bg-white border-2 border-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 hover:border-slate-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 shadow-sm"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#EA4335" d="M12 5.04c1.9 0 3.51.68 4.67 1.77l3.5-3.5C17.91 1.24 15.21 0 12 0 7.31 0 3.25 2.68 1.24 6.64l3.97 3.08C6.15 7.03 8.84 5.04 12 5.04z" />
                                <path fill="#4285F4" d="M23.49 12.27c0-.85-.07-1.67-.21-2.47H12v4.61h6.45c-.28 1.48-1.12 2.74-2.38 3.58l3.71 2.87c2.17-2 3.42-4.94 3.42-8.59z" />
                                <path fill="#FBBC05" d="M5.21 14.28c-.24-.72-.37-1.49-.37-2.28 0-.79.13-1.56.37-2.28L1.24 6.64C.45 8.24 0 10.06 0 12c0 1.94.45 3.76 1.24 5.36l3.97-3.08z" />
                                <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.71-2.87c-1.1.74-2.51 1.18-4.24 1.18-3.16 0-5.85-2.12-6.81-4.99L1.24 17.36C3.25 21.32 7.31 24 12 24z" />
                            </svg>
                            Google Account
                        </button>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-slate-400 text-sm font-medium italic">
                        "Dancing is the language of the soul."
                    </p>
                </div>
            </div>
        </div>
    );
}

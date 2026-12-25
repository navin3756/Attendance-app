"use client";

import React, { useState, useEffect, use } from 'react';
import { CheckSquare, Calendar, Users, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

interface Batch {
    id: string;
    name: string;
    category: string;
}

export default function AttendancePage({
    params,
    searchParams,
}: {
    params: Promise<{ [key: string]: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedParams = use(params);
    const resolvedSearchParams = use(searchParams);
    const [isLaunching, setIsLaunching] = useState(false);
    const [sessionStarted, setSessionStarted] = useState(false);
    const [batches, setBatches] = useState<Batch[]>([]);
    const [loading, setLoading] = useState(true);
    const orgId = '2bff982b-f542-4f9d-a644-682be144d625';

    const fetchBatches = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/classes?org_id=${orgId}`);
            if (response.ok) {
                const data = await response.json();
                setBatches(data);
            }
        } catch (error) {
            console.error('Failed to fetch batches:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBatches();
    }, []);

    const handleLaunch = () => {
        setIsLaunching(true);
        setTimeout(() => {
            setIsLaunching(false);
            setSessionStarted(true);
        }, 1200);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-bold">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Attendance Session</h1>
                    <p className="text-slate-500 text-sm mt-1 italic font-medium">Track real-time attendance or view previous session data.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-8 flex flex-col items-center justify-center">
                    {sessionStarted ? (
                        <div className="text-center animate-in zoom-in-95 duration-300">
                            <div className="w-32 h-32 bg-indigo-50 border-8 border-white shadow-xl rounded-2xl mx-auto mb-6 flex items-center justify-center relative">
                                <div className="absolute inset-2 border-2 border-dashed border-indigo-200 rounded-lg animate-pulse" />
                                <Sparkles className="text-indigo-600" size={48} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900">Session Live!</h2>
                            <p className="text-slate-500 mt-2">QR Code generated and awaiting scans.</p>
                            <button
                                onClick={() => setSessionStarted(false)}
                                className="mt-8 text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-6 py-2.5 rounded-xl transition-all"
                            >
                                End Session
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mb-6">
                                <CheckSquare size={40} />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">Start Attendance Session</h2>
                            <p className="text-slate-500 text-center mt-2 max-w-md">Select a batch to generate a unique QR code for students to scan.</p>
                            <div className="w-full max-w-sm mt-8 space-y-4">
                                <div className="relative">
                                    <select
                                        disabled={loading}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none disabled:opacity-50"
                                    >
                                        <option>{loading ? 'Loading batches...' : 'Select a batch...'}</option>
                                        {batches.map(batch => (
                                            <option key={batch.id} value={batch.id}>
                                                {batch.name}
                                            </option>
                                        ))}
                                    </select>
                                    {loading && (
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                            <Loader2 size={18} className="animate-spin text-slate-400" />
                                        </div>
                                    )}
                                </div>
                                <button
                                    onClick={handleLaunch}
                                    disabled={isLaunching}
                                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-70"
                                >
                                    {isLaunching ? 'Initializing...' : 'Launch Session'}
                                    {!isLaunching && <ArrowRight size={18} />}
                                </button>
                            </div>
                        </>
                    )}
                </div>

                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                    <h3 className="font-bold text-slate-900 mb-6 font-bold">Session Insights</h3>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 tracking-wider uppercase">Last Session</p>
                                <p className="font-semibold text-slate-800">Yesterday, 2:30 PM</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                                <Users size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 tracking-wider uppercase">Attendance Rate</p>
                                <p className="font-semibold text-slate-800">94% Average</p>
                            </div>
                        </div>
                    </div>
                    <button className="mt-12 w-full py-3 bg-slate-50 text-slate-600 rounded-xl font-semibold border border-slate-100 hover:bg-slate-100 transition-all text-sm italic">
                        View Analytics
                    </button>
                </div>
            </div>
        </div>
    );
}

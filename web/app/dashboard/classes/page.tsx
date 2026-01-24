"use client";

import React, { useState, useEffect, use } from 'react';
import { BookOpen, Plus, Search, Filter, Trash2, GraduationCap, MapPin } from 'lucide-react';
import CreateClassModal from '@/components/CreateClassModal';
import { API_BASE_URL } from '@/lib/api';

interface Batch {
    id: string;
    name: string;
    category: string;
    created_at: string;
}

export default function ClassesPage({
    params,
    searchParams,
}: {
    params: Promise<{ [key: string]: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedParams = use(params);
    const resolvedSearchParams = use(searchParams);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [batches, setBatches] = useState<Batch[]>([]);
    const [loading, setLoading] = useState(true);
    const orgId = '2bff982b-f542-4f9d-a644-682be144d625'; // Default test org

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
    }, [refreshTrigger]);

    const handleSuccess = () => {
        setRefreshTrigger(prev => prev + 1);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Batch Management</h1>
                    <p className="text-slate-500 text-sm mt-1">View and manage all dance batches and schedules.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl shadow-sm hover:bg-indigo-700 transition-all font-medium whitespace-nowrap active:scale-95"
                >
                    <Plus size={18} />
                    Create New Batch
                </button>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full text-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search batches..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                    />
                </div>
                <div className="relative w-full md:w-48 text-sm">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <select className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none appearance-none">
                        <option>All Categories</option>
                        <option>Scottsdale</option>
                        <option>Gilbert</option>
                        <option>Chandler</option>
                        <option>N. Phoenix</option>
                        <option>Glendale</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="py-20 flex flex-col items-center justify-center">
                    <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="text-slate-500 font-medium">Loading classes...</p>
                </div>
            ) : batches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {batches.map((cls) => (
                        <div key={cls.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-all group">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <BookOpen size={24} />
                                </div>
                                <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-wider border border-slate-100">
                                    {cls.category}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{cls.name}</h3>
                            <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-slate-400 text-xs">
                                    <MapPin size={14} />
                                    <span>Main Campus</span>
                                </div>
                                <button className="p-2 text-slate-400 hover:text-rose-600 transition-colors">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100 text-slate-400">
                        <BookOpen size={24} />
                    </div>
                    <h3 className="text-slate-800 font-bold italic">No batches found</h3>
                    <p className="text-slate-500 text-sm max-w-xs mt-1">Start by creating your first dance batch to begin tracking attendance.</p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="mt-6 px-6 py-2 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all active:scale-95"
                    >
                        Get Started
                    </button>
                </div>
            )}

            <CreateClassModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleSuccess}
            />
        </div>
    );
}

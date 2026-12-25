"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

const batchSchema = z.object({
    name: z.string().min(3, 'Batch name must be at least 3 characters'),
    category: z.string().min(1, 'Category is required'),
});

type BatchFormValues = z.infer<typeof batchSchema>;

interface CreateClassModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function CreateClassModal({ isOpen, onClose, onSuccess }: CreateClassModalProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<BatchFormValues>({
        resolver: zodResolver(batchSchema)
    });

    if (!isOpen) return null;

    const onSubmit = async (data: BatchFormValues) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/classes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.name,
                    category: data.category,
                    org_id: '2bff982b-f542-4f9d-a644-682be144d625' // Default test org
                }),
            });

            if (response.ok) {
                reset();
                onSuccess();
                onClose();
            }
        } catch (error) {
            console.error('Failed to create class:', error);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Create New Batch</h2>
                        <p className="text-slate-500 text-sm">Add a new dance batch to your organization</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                        <X size={20} className="text-slate-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Batch Name</label>
                        <input
                            {...register('name')}
                            className={`w-full px-4 py-2.5 bg-slate-50 border ${errors.name ? 'border-red-300 focus:ring-red-500/20' : 'border-slate-200 focus:ring-indigo-500/20'} rounded-xl focus:outline-none focus:ring-4 transition-all`}
                            placeholder="e.g. Scottsdale Senior Kids"
                        />
                        {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Category / Location</label>
                        <select
                            {...register('category')}
                            className={`w-full px-4 py-2.5 bg-slate-50 border ${errors.category ? 'border-red-300 focus:ring-red-500/20' : 'border-slate-200 focus:ring-indigo-500/20'} rounded-xl focus:outline-none focus:ring-4 transition-all appearance-none`}
                        >
                            <option value="">Select Category</option>
                            <option value="Scottsdale">Scottsdale</option>
                            <option value="Gilbert">Gilbert</option>
                            <option value="Chandler">Chandler</option>
                            <option value="N. Phoenix">North Phoenix</option>
                            <option value="Glendale">Glendale</option>
                            <option value="East Valley">East Valley (Couples)</option>
                            <option value="Elite Team">Elite Competitive Team</option>
                            <option value="Private">Private Classes</option>
                            <option value="Special Events">Special Events (Let's Nacho)</option>
                        </select>
                        {errors.category && <p className="text-xs text-red-500 font-medium">{errors.category.message}</p>}
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 border border-slate-200 text-slate-600 font-bold rounded-2xl hover:bg-slate-50 transition-all active:scale-95"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-[2] px-4 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                'Create Batch'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

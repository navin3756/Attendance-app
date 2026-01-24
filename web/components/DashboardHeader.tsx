"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { Bell } from 'lucide-react';

export default function DashboardHeader() {
    const pathname = usePathname();
    const pageTitle = pathname.split('/').filter(Boolean).slice(-1)[0] || 'Overview';

    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-slate-500">
                <span className="text-slate-400 font-medium capitalize">Dashboard</span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-900 font-semibold capitalize">{pageTitle}</span>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>
                <div className="h-8 w-px bg-slate-200 mx-1" />
                <button className="flex items-center gap-2 p-1.5 pr-3 hover:bg-slate-50 rounded-full transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                        AD
                    </div>
                    <span className="text-sm font-medium text-slate-700 hidden sm:block">Admin</span>
                </button>
            </div>
        </header>
    );
}

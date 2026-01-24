"use client";

import React from 'react';
import {
    Users,
    BookOpen,
    CheckSquare,
    TrendingUp,
    ArrowUpRight,
    Calendar,
    Clock
} from 'lucide-react';

const stats = [
    { name: 'Total Students', value: '452', icon: Users, change: '+12%', changeType: 'increase', color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Active Classes', value: '24', icon: BookOpen, change: '4 today', changeType: 'neutral', color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'Avg. Attendance', value: '92%', icon: CheckSquare, change: '+2.1%', changeType: 'increase', color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: 'Growth Rate', value: '18%', icon: TrendingUp, change: '+4%', changeType: 'increase', color: 'text-violet-600', bg: 'bg-violet-50' },
];

export default function DashboardOverview() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Welcome Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                    <p className="text-slate-500 text-sm mt-1">Welcome back, Admin. Here's what's happening today.</p>
                </div>
                <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-50 rounded-xl flex items-center gap-2">
                        <Calendar size={16} className="text-indigo-600" />
                        Jan 24, 2026
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${stat.changeType === 'increase' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-600'
                                }`}>
                                {stat.change}
                                {stat.changeType === 'increase' && <ArrowUpRight size={12} />}
                            </div>
                        </div>
                        <h3 className="text-slate-500 text-sm font-medium">{stat.name}</h3>
                        <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
                        <h2 className="font-bold text-slate-900">Today's Classes</h2>
                        <button
                            onClick={() => alert('Full schedule management coming soon!')}
                            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                            View Schedule
                        </button>
                    </div>
                    <div className="p-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors">
                                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex flex-col items-center justify-center font-bold">
                                    <span className="text-xs uppercase opacity-70">Mar</span>
                                    <span className="leading-none">{20 + i}</span>
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-slate-900">Advanced Mathematics - Section B</h4>
                                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                                        <span className="flex items-center gap-1 text-indigo-600 font-medium">
                                            <Clock size={12} />
                                            {9 + i}:00 AM
                                        </span>
                                        <span>•</span>
                                        <span>Room 402</span>
                                        <span>•</span>
                                        <span>32 Students</span>
                                    </div>
                                </div>
                                <div className="flex items-center -space-x-2">
                                    {[1, 2, 3].map(j => (
                                        <div key={j} className="w-7 h-7 rounded-full border-2 border-white bg-slate-200" />
                                    ))}
                                    <div className="w-7 h-7 rounded-full border-2 border-white bg-indigo-100 text-[10px] font-bold text-indigo-600 flex items-center justify-center">
                                        +29
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Notifications */}
                <div className="space-y-8">
                    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl text-white shadow-lg shadow-indigo-200 overflow-hidden relative group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                        <h3 className="text-xl font-bold relative z-10">Attendance Report</h3>
                        <p className="text-indigo-100 text-sm mt-2 relative z-10">Generate weekly attendance summary for all departments.</p>
                        <button
                            onClick={() => alert('Generating Weekly Attendance PDF...')}
                            className="mt-6 w-full py-3 bg-white text-indigo-600 rounded-2xl font-bold shadow-sm hover:bg-indigo-50 transition-all active:scale-[0.98] relative z-10"
                        >
                            Download PDF
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-6">Quick Links</h3>
                        <div className="space-y-3">
                            <button
                                onClick={() => alert('Organization Management access required.')}
                                className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all group"
                            >
                                <span className="text-sm font-semibold text-slate-700">Manage Organizations</span>
                                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm" />
                            </button>
                            <button
                                onClick={() => alert('Opening System Core Settings...')}
                                className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all group text-sm"
                            >
                                <span className="text-sm font-semibold text-slate-700">System Settings</span>
                                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

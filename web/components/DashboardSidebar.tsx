"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    CheckSquare,
    BarChart3,
    LogOut,
    Menu,
    X,
    User as UserIcon
} from 'lucide-react';
import { useAuth } from './AuthContext';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Users', href: '/dashboard/users', icon: Users },
    { name: 'Batches', href: '/dashboard/classes', icon: BookOpen },
    { name: 'Attendance', href: '/dashboard/attendance', icon: CheckSquare },
    { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
];

export default function DashboardSidebar() {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user, signOut } = useAuth();

    return (
        <>
            {/* Mobile Sidebar Toggle */}
            <button
                className="lg:hidden fixed top-4 left-4 z-[60] p-2 bg-white border border-slate-200 rounded-lg shadow-sm"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out
                lg:relative lg:translate-x-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="h-full flex flex-col">
                    {/* Logo */}
                    <div className="h-16 flex items-center px-6 border-b border-slate-50">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
                            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                                Attendance
                            </span>
                        </div>
                    </div>

                    {/* Nav Links */}
                    <nav className="flex-1 px-4 py-6 space-y-1">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className={`
                                        flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                                        ${isActive
                                            ? 'bg-indigo-50 text-indigo-700'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}
                                    `}
                                >
                                    <item.icon size={20} className={isActive ? 'text-indigo-600' : ''} />
                                    <span className="font-medium text-sm">{item.name}</span>
                                    {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Profile Summary */}
                    <div className="p-4 border-t border-slate-100 mt-auto">
                        <button
                            onClick={signOut}
                            className="flex items-center gap-3 w-full p-2 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors group"
                        >
                            <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center border border-slate-100 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                <UserIcon size={18} />
                            </div>
                            <div className="text-left overflow-hidden">
                                <p className="text-xs font-semibold truncate text-slate-900">{user?.user_metadata?.full_name || 'ABCD Staff'}</p>
                                <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
                            </div>
                            <LogOut size={16} className="ml-auto flex-shrink-0 group-hover:text-rose-600 transition-colors" />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
